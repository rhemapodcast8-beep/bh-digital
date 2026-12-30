'use client';

import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { BookOpen, Check, ChevronRight, Flame, NotebookPen, Plus, RefreshCw } from 'lucide-react';
import { useI18n } from '@/lib/i18n/I18nContext';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';
import { LIVROS_BIBLICOS } from '@/lib/data/livros-biblicos';
import { addJourneyNote, chapterReaderHref, cloneJourneyForImport, dateInJourneyTimeZone, getCurrentPlanDay, getJourneyChapters, getReadingDates, getReadingStreak, getTotalProgress, isJourneyCompleted, isPlanCalendarEnded, mergeSavedJourney, updateChapterReadState } from '@/lib/jornada-biblica/progress';
import { createJourney } from '@/lib/jornada-biblica/plans';
import { readAccountJourneyCache, readGuestJourneyStorage, writeAccountJourneyCache, writeGuestJourneyStorage } from '@/lib/jornada-biblica/storage';
import { isBibleJourney, isJourneyMutation } from '@/lib/jornada-biblica/validation';
import { JourneySessionGuard, type JourneySessionToken } from '@/lib/jornada-biblica/session-guard';
import { blockPendingOperation, preservePendingForRetry } from '@/lib/jornada-biblica/pending-operations';
import { fetchJourneyJson } from '@/lib/jornada-biblica/request';
import type { AccountJourneyCache, BibleJourney, GuestJourneyStorage, JourneyEventPageInfo, JourneyMutation, JourneyNote, JourneyPlanDays, JourneySnapshotCursor } from '@/lib/jornada-biblica/types';

type PageMode = 'loading' | 'visitor' | 'account' | 'offline' | 'account-offline';

function applyMutation(journeys: BibleJourney[], mutation: JourneyMutation): BibleJourney[] {
  if (mutation.action === 'saveJourney') {
    if (journeys.some((journey) => journey.id === mutation.journey.id)) return journeys;
    return [mutation.journey, ...journeys];
  }
  return journeys.map((journey) => {
    if (journey.id !== mutation.journeyId) return journey;
    if (mutation.action === 'markChapter') {
      return updateChapterReadState(journey, mutation.bookNumber, mutation.chapter, mutation.readAt, mutation.updatedAt, mutation.operationId);
    }
    return addJourneyNote(journey, mutation.note);
  });
}

function mergeJourneyPages(existing: BibleJourney[], incoming: BibleJourney[]): BibleJourney[] {
  const byId = new Map(existing.map((journey) => [journey.id, journey]));
  for (const next of incoming) {
    const current = byId.get(next.id);
    if (!current) {
      byId.set(next.id, next);
      continue;
    }
    const progress = next.progress;
    const notes = [...new Map([...current.notes, ...next.notes].map((note) => [note.id, note])).values()]
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    const history = [...new Map([...(current.history ?? []), ...(next.history ?? [])].map((event) => [event.id, event])).values()]
      .sort((a, b) => a.occurredAt.localeCompare(b.occurredAt));
    byId.set(next.id, { ...current, ...next, progress, notes, history });
  }
  return [...byId.values()];
}

function isJourneyEventPageInfo(value: unknown): value is JourneyEventPageInfo {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const page = value as Record<string, unknown>;
  const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  const validCursor = (cursor: unknown, timestampKey: string) => cursor === null || (
    Boolean(cursor) && typeof cursor === 'object' && !Array.isArray(cursor)
    && typeof (cursor as Record<string, unknown>).id === 'string'
    && uuid.test((cursor as Record<string, unknown>).id as string)
    && Number.isFinite(Date.parse(String((cursor as Record<string, unknown>)[timestampKey])))
  );
  return Number.isSafeInteger(page.userRevision) && Number(page.userRevision) >= 0
    && Number.isSafeInteger(page.journeyRevision) && Number(page.journeyRevision) >= 0
    && typeof page.hasMoreNotes === 'boolean' && typeof page.hasMoreHistory === 'boolean'
    && typeof page.notesDone === 'boolean' && typeof page.historyDone === 'boolean'
    && validCursor(page.notesCursor, 'createdAt') && validCursor(page.historyCursor, 'occurredAt')
    && page.hasMoreNotes === (page.notesCursor !== null) && page.hasMoreHistory === (page.historyCursor !== null)
    && page.notesDone === !page.hasMoreNotes && page.historyDone === !page.hasMoreHistory;
}

function makeId(): string {
  return crypto.randomUUID();
}

export function JornadaBiblicaClient() {
  const { t, locale, localizePath } = useI18n();
  const copy = t.jornada;
  const [mode, setMode] = useState<PageMode>('loading');
  const [accountId, setAccountId] = useState<string | null>(null);
  const [journeys, setJourneys] = useState<BibleJourney[]>([]);
  const [guestData, setGuestData] = useState<GuestJourneyStorage>(() => readGuestJourneyStorage());
  const [accountCache, setAccountCache] = useState<AccountJourneyCache>({ version: 2, journeys: [], pending: [] });
  const [journeyCursor, setJourneyCursor] = useState<JourneySnapshotCursor | null>(null);
  const [journeyEventPages, setJourneyEventPages] = useState<Record<string, JourneyEventPageInfo>>({});
  const [loadingPage, setLoadingPage] = useState(false);
  const [selectedJourneyId, setSelectedJourneyId] = useState('');
  const [selectedDay, setSelectedDay] = useState(1);
  const [selectedPlan, setSelectedPlan] = useState<JourneyPlanDays>(90);
  const [showPlanChooser, setShowPlanChooser] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [noteFeedback, setNoteFeedback] = useState('');
  const [syncError, setSyncError] = useState(false);
  const [importing, setImporting] = useState(false);
  const [importFeedback, setImportFeedback] = useState('');
  const [activeImportDialog, setActiveImportDialog] = useState(true);
  const guestRef = useRef(guestData);
  const accountIdRef = useRef(accountId);
  const sessionGuardRef = useRef(new JourneySessionGuard());
  const refreshSequenceRef = useRef(0);
  const flushingRef = useRef(new Set<string>());

  const commitGuestData = useCallback((next: GuestJourneyStorage) => {
    guestRef.current = next;
    setGuestData(next);
    writeGuestJourneyStorage(next);
  }, []);

  const commitAccountCache = useCallback((userId: string, next: AccountJourneyCache, token?: JourneySessionToken) => {
    writeAccountJourneyCache(userId, next);
    if (userId === accountIdRef.current && (!token || sessionGuardRef.current.isCurrent(token))) setAccountCache(next);
  }, []);

  const flushPending = useCallback(async (userId: string, force = false): Promise<boolean> => {
    if (flushingRef.current.has(userId)) return false;
    const token = sessionGuardRef.current.capture();
    if (token.userId !== userId) return false;
    flushingRef.current.add(userId);
    let cache = readAccountJourneyCache(userId);
    try {
      while (cache.pending.length) {
        if (!sessionGuardRef.current.isCurrent(token)) return false;
        const mutation = cache.pending[0];
        if (cache.blockedOperationId === mutation.operationId && !force) return false;
        if (cache.blockedOperationId === mutation.operationId && force) {
          cache = { ...cache, blockedOperationId: undefined };
          commitAccountCache(userId, cache, token);
          force = false;
        }
        const { response, body } = await fetchJourneyJson('/api/jornada-biblica', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(mutation),
        });
        if (!response.ok) {
          const failure = body as { retryable?: boolean } | null;
          if (failure?.retryable === false) {
            cache = blockPendingOperation(cache, mutation.operationId);
            commitAccountCache(userId, cache, token);
            if (sessionGuardRef.current.isCurrent(token)) setSyncError(true);
            return false;
          }
          throw new Error('journey_sync_failed');
        }
        const result = body as { journey?: BibleJourney; chapter?: { bookNumber: number; chapter: number; readAt: string | null; updatedAt: string }; completedAt?: string | null; eventAt?: string; note?: JourneyNote; pageInfo?: JourneyEventPageInfo } | null;
        const latestCache = readAccountJourneyCache(userId);
        let nextJourneys = latestCache.journeys;
        if (mutation.action === 'saveJourney' && result && isBibleJourney(result.journey) && isJourneyEventPageInfo(result.pageInfo)) {
          nextJourneys = mergeSavedJourney(nextJourneys, result.journey, mutation.sourceJourneyId ? mutation.journey.id : undefined);
        } else if (mutation.action === 'markChapter' && result?.chapter) {
          if (result.chapter.bookNumber !== mutation.bookNumber || result.chapter.chapter !== mutation.chapter
            || !isJourneyMutation({ ...mutation, readAt: result.chapter.readAt, updatedAt: result.chapter.updatedAt })
            || !result.eventAt || !Number.isFinite(Date.parse(result.eventAt))
            || (result.completedAt !== null && result.completedAt !== undefined && !Number.isFinite(Date.parse(result.completedAt)))) {
            throw new Error('journey_sync_invalid_response');
          }
          nextJourneys = nextJourneys.map((journey) => journey.id === mutation.journeyId
            ? { ...updateChapterReadState(journey, result.chapter!.bookNumber, result.chapter!.chapter, result.chapter!.readAt, result.chapter!.updatedAt, mutation.operationId, result.eventAt), completedAt: result.completedAt ?? null }
            : journey);
        } else if (mutation.action === 'addNote' && result?.note
          && isJourneyMutation({ ...mutation, note: result.note })) {
          nextJourneys = nextJourneys.map((journey) => journey.id === mutation.journeyId
            ? addJourneyNote(journey, result.note!)
            : journey);
        } else {
          cache = blockPendingOperation(latestCache, mutation.operationId);
          commitAccountCache(userId, cache, token);
          if (sessionGuardRef.current.isCurrent(token)) setSyncError(true);
          return false;
        }
        const sameOperation = JSON.stringify(latestCache.pending[0]) === JSON.stringify(mutation);
        const remaining = sameOperation ? latestCache.pending.slice(1) : latestCache.pending;
        for (const pendingMutation of remaining) nextJourneys = applyMutation(nextJourneys, pendingMutation);
        cache = { ...latestCache, journeys: nextJourneys, pending: remaining, blockedOperationId: undefined };
        commitAccountCache(userId, cache, token);
        if (sessionGuardRef.current.isCurrent(token)) {
          setJourneys(cache.journeys);
          if (mutation.action === 'saveJourney') {
            setJourneyEventPages((current) => ({ ...current, [mutation.journey.id]: result.pageInfo as JourneyEventPageInfo }));
          }
        }
      }
      if (sessionGuardRef.current.isCurrent(token)) setSyncError(false);
      return true;
    } catch {
      const retryCache = preservePendingForRetry(readAccountJourneyCache(userId));
      commitAccountCache(userId, retryCache, token);
      if (sessionGuardRef.current.isCurrent(token)) setSyncError(true);
      return false;
    } finally {
      flushingRef.current.delete(userId);
    }
  }, [commitAccountCache]);

  const refreshRemote = useCallback(async () => {
    const requestSequence = ++refreshSequenceRef.current;
    const token = sessionGuardRef.current.capture();
    const isCurrent = () => requestSequence === refreshSequenceRef.current && sessionGuardRef.current.isCurrent(token);
    try {
      const { response, body } = await fetchJourneyJson('/api/jornada-biblica', { cache: 'no-store' });
      if (!response.ok) throw new Error('auth_or_sync_failed');
      const result = body as {
        authenticated: boolean; userId?: string; journeys?: BibleJourney[]; pageInfo?: Record<string, JourneyEventPageInfo>;
        journeyCursor?: JourneySnapshotCursor | null; hasMoreJourneys?: boolean;
      };
      if (!isCurrent()) return;
      if (result.authenticated && result.userId) {
        if (token.userId && token.userId !== result.userId) return;
        if (!token.userId) sessionGuardRef.current.transition(result.userId);
        const activeToken = sessionGuardRef.current.capture();
        const cached = readAccountJourneyCache(result.userId);
        let combined = mergeJourneyPages(cached.journeys, result.journeys ?? []);
        for (const pending of cached.pending) combined = applyMutation(combined, pending);
        const nextCache = { ...cached, journeys: combined };
        if (accountIdRef.current !== result.userId) setActiveImportDialog(true);
        setAccountId(result.userId);
        accountIdRef.current = result.userId;
        setMode('account');
        setSyncError(false);
        commitAccountCache(result.userId, nextCache, activeToken);
        setJourneys(combined);
        setJourneyCursor(result.journeyCursor ?? null);
        setJourneyEventPages(result.pageInfo ?? {});
        if (cached.pending.length) await flushPending(result.userId);
      } else {
        sessionGuardRef.current.transition(null);
        setAccountId(null);
        accountIdRef.current = null;
        setAccountCache({ version: 2, journeys: [], pending: [] });
        setMode('visitor');
        setSyncError(false);
        setJourneys(guestRef.current.journeys);
        setJourneyCursor(null);
        setJourneyEventPages({});
      }
    } catch {
      if (!isCurrent()) return;
      const knownUserId = accountIdRef.current;
      setSyncError(true);
      if (knownUserId) {
        const cached = readAccountJourneyCache(knownUserId);
        commitAccountCache(knownUserId, cached, token);
        setJourneys(cached.journeys);
        setMode('account-offline');
      } else {
        setMode('offline');
        setJourneys(guestRef.current.journeys);
      }
    }
  }, [commitAccountCache, flushPending]);

  const loadMoreJourneys = useCallback(async () => {
    if (!accountId || !journeyCursor || loadingPage) return;
    const userId = accountId;
    const token = sessionGuardRef.current.capture();
    setLoadingPage(true);
    try {
      const query = new URLSearchParams({ cursor: JSON.stringify(journeyCursor) });
      const { response, body } = await fetchJourneyJson(`/api/jornada-biblica?${query.toString()}`, { cache: 'no-store' });
      if (!response.ok) {
        const error = body as { category?: string } | null;
        if (error?.category === 'snapshot_stale') void refreshRemote();
        else if (sessionGuardRef.current.isCurrent(token)) setSyncError(true);
        return;
      }
      const result = body as { userId?: string; journeys?: BibleJourney[]; journeyCursor?: JourneySnapshotCursor | null; pageInfo?: Record<string, JourneyEventPageInfo> };
      if (!sessionGuardRef.current.isCurrent(token) || result.userId !== userId) return;
      const latest = readAccountJourneyCache(userId);
      const journeys = mergeJourneyPages(latest.journeys, result.journeys ?? []);
      const next = { ...latest, journeys };
      commitAccountCache(userId, next, token);
      setJourneys(journeys);
      setJourneyCursor(result.journeyCursor ?? null);
      setJourneyEventPages((current) => ({ ...current, ...(result.pageInfo ?? {}) }));
    } catch {
      if (sessionGuardRef.current.isCurrent(token)) setSyncError(true);
    } finally {
      if (sessionGuardRef.current.isCurrent(token)) setLoadingPage(false);
    }
  }, [accountId, commitAccountCache, journeyCursor, loadingPage, refreshRemote]);

  const loadMoreJourneyEvents = useCallback(async (journeyId: string) => {
    if (!accountId || loadingPage) return;
    const pageInfo = journeyEventPages[journeyId];
    if (!pageInfo || (!pageInfo.hasMoreNotes && !pageInfo.hasMoreHistory)) return;
    const userId = accountId;
    const token = sessionGuardRef.current.capture();
    const cursor: JourneySnapshotCursor = {
      userRevision: pageInfo.userRevision,
      ...(pageInfo.notesCursor ? { notes: pageInfo.notesCursor } : {}),
      ...(pageInfo.historyCursor ? { history: pageInfo.historyCursor } : {}),
      notesDone: pageInfo.notesDone,
      historyDone: pageInfo.historyDone,
    };
    setLoadingPage(true);
    try {
      const query = new URLSearchParams({ journeyId, cursor: JSON.stringify(cursor), includeChapters: 'false' });
      const { response, body } = await fetchJourneyJson(`/api/jornada-biblica?${query.toString()}`, { cache: 'no-store' });
      if (!response.ok) {
        const error = body as { category?: string } | null;
        if (error?.category === 'snapshot_stale') void refreshRemote();
        else if (sessionGuardRef.current.isCurrent(token)) setSyncError(true);
        return;
      }
      const result = body as { userId?: string; journeys?: BibleJourney[]; pageInfo?: Record<string, JourneyEventPageInfo> };
      if (!sessionGuardRef.current.isCurrent(token) || result.userId !== userId) return;
      const latest = readAccountJourneyCache(userId);
      const journeys = mergeJourneyPages(latest.journeys, result.journeys ?? []);
      const next = { ...latest, journeys };
      commitAccountCache(userId, next, token);
      setJourneys(journeys);
      setJourneyEventPages((current) => ({ ...current, ...(result.pageInfo ?? {}) }));
    } catch {
      if (sessionGuardRef.current.isCurrent(token)) setSyncError(true);
    } finally {
      if (sessionGuardRef.current.isCurrent(token)) setLoadingPage(false);
    }
  }, [accountId, commitAccountCache, journeyEventPages, loadingPage, refreshRemote]);

  useEffect(() => {
    const refreshTimer = window.setTimeout(() => void refreshRemote(), 0);

    let unsubscribe = () => {};
    try {
      const supabase = createSupabaseBrowserClient();
      const { data } = supabase.auth.onAuthStateChange((event, session) => {
        if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') {
          const nextUserId = session?.user.id ?? null;
          if (nextUserId !== accountIdRef.current) {
            sessionGuardRef.current.transition(nextUserId);
            refreshSequenceRef.current += 1;
            accountIdRef.current = nextUserId;
            setAccountId(nextUserId);
            setAccountCache(nextUserId ? readAccountJourneyCache(nextUserId) : { version: 2, journeys: [], pending: [] });
            setActiveImportDialog(Boolean(nextUserId));
            setJourneys(nextUserId ? [] : guestRef.current.journeys);
            setMode(nextUserId ? 'loading' : 'visitor');
            setSyncError(false);
            setImporting(false);
            setLoadingPage(false);
            setJourneyCursor(null);
            setJourneyEventPages({});
          }
          void refreshRemote();
        }
      });
      unsubscribe = () => data.subscription.unsubscribe();
    } catch {
      // A configuração do cliente não impede o modo local.
    }

    const handleOnline = () => {
      const userId = accountIdRef.current;
      if (userId) void flushPending(userId);
      else void refreshRemote();
    };
    window.addEventListener('online', handleOnline);
    return () => {
      window.clearTimeout(refreshTimer);
      unsubscribe();
      window.removeEventListener('online', handleOnline);
    };
  }, [flushPending, refreshRemote]);

  const selectedJourney = journeys.find((journey) => journey.id === selectedJourneyId) ?? journeys[0] ?? null;
  const currentDay = selectedJourney ? getCurrentPlanDay(selectedJourney) : 1;
  const calendarEnded = selectedJourney ? isPlanCalendarEnded(selectedJourney) : false;
  const journeyCompleted = selectedJourney ? isJourneyCompleted(selectedJourney) : false;
  const selectedJourneyChapters = useMemo(() => selectedJourney ? getJourneyChapters(selectedJourney) : [], [selectedJourney]);
  const selectedDayChapters = selectedJourneyChapters.filter((chapter) => chapter.dayNumber === selectedDay);
  const dailyRead = selectedDayChapters.filter((chapter) => chapter.readAt !== null).length;
  const dailyProgress = { read: dailyRead, total: selectedDayChapters.length, percent: selectedDayChapters.length ? Math.round((dailyRead / selectedDayChapters.length) * 100) : 0 };
  const currentDayChapters = selectedJourneyChapters.filter((chapter) => chapter.dayNumber === currentDay);
  const currentDayRead = currentDayChapters.filter((chapter) => chapter.readAt !== null).length;
  const currentDayProgress = { read: currentDayRead, total: currentDayChapters.length, percent: currentDayChapters.length ? Math.round((currentDayRead / currentDayChapters.length) * 100) : 0 };
  const totalProgress = selectedJourney ? getTotalProgress(selectedJourney) : { read: 0, total: 0, percent: 0 };
  const nextUnread = selectedJourneyChapters.find((chapter) => chapter.readAt === null) ?? null;
  const readingDates = selectedJourney ? getReadingDates(selectedJourney) : [];
  const streak = selectedJourney ? getReadingStreak(selectedJourney) : 0;
  const pendingCount = accountCache.pending.length;
  const preservedRecordCount = (accountCache.preservedRecords?.length ?? 0) + (guestData.preservedRecords?.length ?? 0);
  const importCandidates = accountId
    ? guestData.journeys.filter((journey) => !(guestData.importedByAccount[accountId] ?? []).includes(journey.id))
    : [];
  const shouldAskImport = mode === 'account' && activeImportDialog && importCandidates.length > 0;

  const persistJourneyMutation = useCallback((journey: BibleJourney, mutation: JourneyMutation) => {
    const userId = accountIdRef.current;
    if (userId && (mode === 'account' || mode === 'account-offline')) {
      const current = readAccountJourneyCache(userId);
      const next = {
        version: 2 as const,
        journeys: applyMutation(current.journeys, mutation),
        pending: [...current.pending, mutation],
        ...(current.preservedRecords?.length ? { preservedRecords: current.preservedRecords } : {}),
      };
      commitAccountCache(userId, next);
      setJourneys(next.journeys);
      setSyncError(false);
      if (mode === 'account') void flushPending(userId);
      return;
    }

    const current = guestRef.current;
    const nextJourneys = mergeSavedJourney(current.journeys, journey);
    commitGuestData({ ...current, journeys: nextJourneys });
    setJourneys(nextJourneys);
  }, [commitAccountCache, commitGuestData, flushPending, mode]);

  const startPlan = () => {
    const now = new Date();
    const journey = createJourney(makeId(), selectedPlan, dateInJourneyTimeZone(now), now.toISOString());
    setSelectedJourneyId(journey.id);
    setSelectedDay(1);
    setShowPlanChooser(false);
    if (accountId && (mode === 'account' || mode === 'account-offline')) {
      persistJourneyMutation(journey, { action: 'saveJourney', operationId: makeId(), journey });
    } else {
      const current = guestRef.current;
      const nextJourneys = [journey, ...current.journeys];
      commitGuestData({ ...current, journeys: nextJourneys });
      setJourneys(nextJourneys);
    }
  };

  const toggleChapter = (bookNumber: number, chapterNumber: number, wasRead: boolean) => {
    if (!selectedJourney) return;
    const timestamp = new Date().toISOString();
    const operationId = makeId();
    const updated = updateChapterReadState(
      selectedJourney,
      bookNumber,
      chapterNumber,
      wasRead ? null : timestamp,
      timestamp,
      operationId,
    );
    const mutation: JourneyMutation = {
      action: 'markChapter',
      operationId,
      journeyId: selectedJourney.id,
      bookNumber,
      chapter: chapterNumber,
      readAt: wasRead ? null : timestamp,
      updatedAt: timestamp,
    };
    if (accountId && (mode === 'account' || mode === 'account-offline')) {
      const current = readAccountJourneyCache(accountId);
      const next = { ...current, journeys: applyMutation(current.journeys, mutation), pending: [...current.pending, mutation] };
      commitAccountCache(accountId, next);
      setJourneys(next.journeys);
      if (mode === 'account') void flushPending(accountId);
    } else {
      const current = guestRef.current;
      const next = { ...current, journeys: current.journeys.map((item) => item.id === updated.id ? updated : item) };
      commitGuestData(next);
      setJourneys(next.journeys);
    }
  };

  const submitNote = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedJourney) return;
    const body = noteText.trim();
    if (!body) {
      setNoteFeedback(copy.noteRequired);
      return;
    }
    const note: JourneyNote = { id: makeId(), dayNumber: selectedDay, body, createdAt: new Date().toISOString() };
    const updated = addJourneyNote(selectedJourney, note);
    setNoteText('');
    setNoteFeedback(copy.noteSaved);
    if (accountId && (mode === 'account' || mode === 'account-offline')) {
      const mutation: JourneyMutation = { action: 'addNote', operationId: makeId(), journeyId: selectedJourney.id, dayNumber: selectedDay, note };
      const current = readAccountJourneyCache(accountId);
      const next = { ...current, journeys: applyMutation(current.journeys, mutation), pending: [...current.pending, mutation] };
      commitAccountCache(accountId, next);
      setJourneys(next.journeys);
      if (mode === 'account') void flushPending(accountId);
    } else {
      const current = guestRef.current;
      const next = { ...current, journeys: current.journeys.map((item) => item.id === updated.id ? updated : item) };
      commitGuestData(next);
      setJourneys(next.journeys);
    }
  };

  const importLocalJourneys = async () => {
    if (!accountId || !importCandidates.length) return;
    const userId = accountId;
    const token = sessionGuardRef.current.capture();
    if (token.userId !== userId) return;
    setImporting(true);
    setImportFeedback('');
    try {
      for (const localJourney of importCandidates) {
        if (!sessionGuardRef.current.isCurrent(token)) return;
        const current = readAccountJourneyCache(userId);
        let mutation = current.pending.find((pending): pending is Extract<JourneyMutation, { action: 'saveJourney' }> =>
          pending.action === 'saveJourney' && pending.sourceJourneyId === localJourney.id);
        if (!mutation) {
          const copy = cloneJourneyForImport(localJourney, makeId);
          mutation = { action: 'saveJourney', operationId: makeId(), sourceJourneyId: localJourney.id, journey: copy };
          const next = {
            ...current,
            journeys: applyMutation(current.journeys, mutation),
            pending: [...current.pending, mutation],
          };
          commitAccountCache(userId, next, token);
          setJourneys(next.journeys);
        }
        if (!await flushPending(userId) || !sessionGuardRef.current.isCurrent(token)) throw new Error('import_failed');

        const guest = guestRef.current;
        const importedIds = new Set(guest.importedByAccount[userId] ?? []);
        importedIds.add(localJourney.id);
        commitGuestData({
          ...guest,
          importedByAccount: { ...guest.importedByAccount, [userId]: [...importedIds] },
        });
      }
      if (!sessionGuardRef.current.isCurrent(token)) return;
      setImportFeedback(copy.importSuccess);
      setActiveImportDialog(false);
    } catch {
      if (sessionGuardRef.current.isCurrent(token)) setImportFeedback(copy.importError);
    } finally {
      if (sessionGuardRef.current.isCurrent(token)) setImporting(false);
    }
  };

  const dismissImport = () => setActiveImportDialog(false);

  const syncText = mode === 'visitor'
    ? copy.localProgress
    : mode === 'account' && !syncError && pendingCount === 0
      ? copy.accountSync
      : mode === 'account' || mode === 'account-offline'
        ? (accountCache.blockedOperationId ? copy.syncPermanent : syncError || pendingCount ? copy.syncPending : copy.accountSync)
        : copy.authCheckError;

  const formatDate = (value: string) => {
    const date = /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(`${value}T12:00:00.000Z`) : new Date(value);
    return new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(date);
  };

  if (mode === 'loading') {
    return <main className="mx-auto max-w-6xl px-4 py-20 text-center text-slate-300">{copy.loading}</main>;
  }

  return (
    <main className="mx-auto max-w-6xl px-4 pb-20 pt-10 text-slate-100 sm:px-6">
      <header className="mb-8 rounded-3xl border border-[#D4AF37]/20 bg-gradient-to-br from-[#101d37] via-[#0b1427] to-[#111827] p-6 shadow-2xl sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#E5C05B]">BH DIGITAL · BÍBLIA</p>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{copy.title}</h1>
            <p className="mt-3 text-slate-300">{copy.subtitle}</p>
          </div>
          <div className="rounded-2xl border border-slate-700 bg-slate-950/40 px-4 py-3 text-sm text-slate-300" role="status">
            <span className={`mr-2 inline-block h-2 w-2 rounded-full ${mode === 'account' && !syncError && !preservedRecordCount ? 'bg-emerald-400' : mode === 'visitor' && !preservedRecordCount ? 'bg-sky-400' : 'bg-amber-400'}`} />
            {syncText}
            {preservedRecordCount ? <p className="mt-1 text-xs text-amber-200">{preservedRecordCount} registro(s) antigo(s) preservado(s) para recuperação.</p> : null}
            {(syncError || pendingCount > 0) && accountId && (
              <button onClick={() => void flushPending(accountId, Boolean(accountCache.blockedOperationId))} className="ml-3 inline-flex items-center gap-1 text-[#E5C05B] hover:text-white">
                <RefreshCw className="h-3.5 w-3.5" />
                {copy.retry}
              </button>
            )}
          </div>
        </div>
      {!shouldAskImport && importFeedback && <p role="status" className="mb-5 rounded-xl border border-emerald-800 bg-emerald-950/40 px-4 py-3 text-sm text-emerald-200">{importFeedback}</p>}
      </header>

      {journeys.length > 0 && (
        <div className="mb-6 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
          <label htmlFor="journey-select" className="text-sm font-semibold text-slate-300">{copy.title}</label>
          <select id="journey-select" value={selectedJourney?.id ?? ''} onChange={(event) => { setSelectedJourneyId(event.target.value); setSelectedDay(1); }} className="min-w-56 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white">
            {journeys.map((journey) => (
              <option key={journey.id} value={journey.id}>
                {journey.planDays} {copy.days} · {formatDate(journey.startedOn)} · {mode === 'visitor' || mode === 'offline' ? copy.localJourney : copy.accountJourney}
              </option>
            ))}
          </select>
          {journeyCursor && <button disabled={loadingPage} onClick={() => void loadMoreJourneys()} className="rounded-xl border border-slate-700 px-3 py-2 text-sm text-slate-300 disabled:opacity-50">{loadingPage ? copy.loading : copy.loadMore}</button>}
          <button onClick={() => setShowPlanChooser((open) => !open)} className="ml-auto inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/40 px-4 py-2 text-sm font-semibold text-[#E5C05B] hover:bg-[#D4AF37]/10">
            <Plus className="h-4 w-4" />{copy.newPlan}
          </button>
        </div>
      )}

      {(journeys.length === 0 || showPlanChooser) && (
        <section className="mb-8 rounded-3xl border border-slate-800 bg-slate-900/75 p-6 sm:p-8">
          <h2 className="text-xl font-bold">{copy.choosePlan}</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">{copy.planDescription}</p>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {([30, 90, 365] as const).map((days) => (
              <button key={days} onClick={() => setSelectedPlan(days)} aria-pressed={selectedPlan === days} className={`rounded-2xl border p-4 text-left transition ${selectedPlan === days ? 'border-[#D4AF37] bg-[#D4AF37]/10' : 'border-slate-700 bg-slate-950/40 hover:border-slate-500'}`}>
                <span className="block text-lg font-bold text-white">{days} {copy.days}</span>
                <span className="mt-1 block text-sm text-slate-400">{Math.floor(1189 / days)}–{Math.ceil(1189 / days)} {copy.chapterCount} / {copy.day.toLowerCase()}</span>
              </button>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <button onClick={startPlan} className="rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 px-5 py-3 font-bold text-white shadow-lg shadow-blue-950/50 hover:brightness-110">{copy.startPlan}</button>
            {journeys.length > 0 && <button onClick={() => setShowPlanChooser(false)} className="rounded-xl border border-slate-700 px-5 py-3 text-slate-300 hover:bg-slate-800">{t.nav.back}</button>}
          </div>
        </section>
      )}

      {selectedJourney && (
        <>
          <section className="mb-6 grid gap-4 md:grid-cols-3">
            <ProgressCard title={copy.totalProgress} value={`${totalProgress.read} / ${totalProgress.total}`} percent={totalProgress.percent} />
            <ProgressCard title={`${copy.dailyProgress} · ${copy.day} ${currentDay}`} value={`${currentDayProgress.read} / ${currentDayProgress.total}`} percent={currentDayProgress.percent} />
            <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-300"><Flame className="h-4 w-4 text-orange-400" />{copy.readingStreak}</div>
              <p className="mt-3 text-3xl font-extrabold text-white">{streak} <span className="text-base font-medium text-slate-400">{copy.days}</span></p>
              <p className="mt-1 text-xs text-slate-500">{readingDates.length} {copy.readingRecorded.toLowerCase()}</p>
            </div>
          </section>

          <section className="mb-6 flex flex-wrap items-center gap-3 rounded-2xl border border-[#D4AF37]/20 bg-[#101a2d] p-4">
            {nextUnread ? (
              <Link href={localizePath(chapterReaderHref(nextUnread))} className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 font-bold text-slate-950 hover:bg-[#E5C05B]">
                <BookOpen className="h-5 w-5" />{copy.continueReading}<ChevronRight className="h-4 w-4" />
              </Link>
            ) : <span className="font-semibold text-emerald-300">{copy.noUnread}</span>}
            <span className="text-sm text-slate-400">{journeyCompleted ? copy.journeyCompleted : calendarEnded ? copy.planEnded : `${selectedJourney.planDays} ${copy.days} · ${copy.day} ${currentDay} / ${selectedJourney.planDays}`}</span>
          </section>

          <section className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/75 p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold">{copy.chapters}</h2>
                  <p className="mt-1 text-sm text-slate-400">{selectedDay === currentDay && !calendarEnded ? copy.today : `${copy.day} ${selectedDay}`} · {dailyProgress.read}/{dailyProgress.total} {copy.chapterCount}</p>
                </div>
                <label className="flex items-center gap-2 text-sm text-slate-300">
                  {copy.selectDay}
                  <select value={selectedDay} onChange={(event) => setSelectedDay(Number(event.target.value))} className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-2 text-white">
                    {Array.from({ length: selectedJourney.planDays }, (_, index) => index + 1).map((day) => <option key={day} value={day}>{copy.day} {day}{day === currentDay && !calendarEnded ? ` · ${copy.today}` : ''}</option>)}
                  </select>
                </label>
              </div>
              <div className="mt-5 space-y-2">
                {selectedDayChapters.map((chapter) => (
                  <div key={`${chapter.bookNumber}-${chapter.chapter}`} className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/40 px-3 py-3">
                    <input
                      type="checkbox"
                      checked={chapter.readAt !== null}
                      onChange={() => toggleChapter(chapter.bookNumber, chapter.chapter, chapter.readAt !== null)}
                      aria-label={`${chapter.readAt ? copy.markUnread : copy.markRead}: ${chapter.bookName} ${chapter.chapter}`}
                      className="h-5 w-5 accent-emerald-500"
                    />
                    <Link href={localizePath(chapterReaderHref(chapter))} className={`min-w-0 flex-1 font-medium hover:text-[#E5C05B] ${chapter.readAt ? 'text-slate-400 line-through' : 'text-slate-100'}`} title={copy.openChapter}>
                      {chapter.bookName} {chapter.chapter}
                    </Link>
                    {chapter.readAt && <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />}
                  </div>
                ))}
                {!selectedDayChapters.length && <p className="rounded-xl border border-slate-800 p-4 text-sm text-slate-400">{copy.completed}</p>}
              </div>
            </div>

            <aside className="space-y-6">
              <div className="rounded-3xl border border-slate-800 bg-slate-900/75 p-5 sm:p-6">
                <div className="flex items-center gap-2"><NotebookPen className="h-5 w-5 text-[#E5C05B]" /><h2 className="text-lg font-bold">{copy.notesTitle}</h2></div>
                <form onSubmit={submitNote} className="mt-4">
                  <textarea value={noteText} onChange={(event) => setNoteText(event.target.value)} maxLength={5000} rows={4} placeholder={copy.notePlaceholder} className="w-full resize-y rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#D4AF37] focus:outline-none" />
                  <button type="submit" className="mt-3 rounded-xl border border-[#D4AF37]/50 px-4 py-2.5 text-sm font-semibold text-[#E5C05B] hover:bg-[#D4AF37]/10">{copy.saveNote}</button>
                  {noteFeedback && <p role="status" className="mt-2 text-xs text-emerald-300">{noteFeedback}</p>}
                </form>
                <div className="mt-5 space-y-3">
                  {selectedJourney.notes.filter((note) => note.dayNumber === selectedDay).map((note) => (
                    <article key={note.id} className="rounded-xl border border-slate-800 bg-slate-950/50 p-3">
                      <p className="whitespace-pre-wrap text-sm leading-6 text-slate-200">{note.body}</p>
                      <time className="mt-2 block text-xs text-slate-500">{formatDate(note.createdAt)}</time>
                    </article>
                  ))}
                </div>
                {journeyEventPages[selectedJourney.id]?.hasMoreNotes && <button disabled={loadingPage} onClick={() => void loadMoreJourneyEvents(selectedJourney.id)} className="mt-3 rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 disabled:opacity-50">{loadingPage ? copy.loading : copy.loadMore}</button>}
              </div>

              <div className="rounded-3xl border border-slate-800 bg-slate-900/75 p-5 sm:p-6">
                <h2 className="text-lg font-bold">{copy.historyTitle}</h2>
                {(selectedJourney.history?.length ?? 0) === 0 && readingDates.length === 0 && selectedJourney.notes.length === 0 ? (
                  <p className="mt-3 text-sm leading-6 text-slate-400">{copy.noHistory}</p>
                ) : (
                  <div className="mt-4 max-h-[28rem] space-y-3 overflow-y-auto pr-1">
                    {[...(selectedJourney.history ?? [])].reverse().map((event) => (
                      <div key={`event-${event.id}`} className="rounded-xl border border-slate-800 bg-slate-950/40 p-3">
                        <p className="text-sm font-semibold text-slate-200">{formatDate(event.occurredAt)}</p>
                        <p className="mt-1 text-xs text-slate-400">{event.eventType === 'read' ? copy.historyRead : copy.historyUnread}: {LIVROS_BIBLICOS.find((book) => book.bookNumber === event.bookNumber)?.nome} {event.chapter}</p>
                      </div>
                    ))}
                    {[...selectedJourney.notes].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map((note) => (
                      <button key={`note-${note.id}`} onClick={() => setSelectedDay(note.dayNumber)} className="block w-full rounded-xl border border-slate-800 bg-slate-950/40 p-3 text-left hover:border-slate-600">
                        <p className="text-xs font-semibold text-[#E5C05B]">{copy.day} {note.dayNumber} · {formatDate(note.createdAt)}</p>
                        <p className="mt-1 line-clamp-3 whitespace-pre-wrap text-sm text-slate-300">{note.body}</p>
                      </button>
                    ))}
                  </div>
                )}
                {journeyEventPages[selectedJourney.id]?.hasMoreHistory && <button disabled={loadingPage} onClick={() => void loadMoreJourneyEvents(selectedJourney.id)} className="mt-3 rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 disabled:opacity-50">{loadingPage ? copy.loading : copy.loadMore}</button>}
              </div>
            </aside>
          </section>
        </>
      )}

      {shouldAskImport && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4" role="presentation">
          <section role="dialog" aria-modal="true" aria-labelledby="journey-import-title" className="w-full max-w-lg rounded-3xl border border-[#D4AF37]/30 bg-[#0b1427] p-6 shadow-2xl sm:p-8">
            <h2 id="journey-import-title" className="text-2xl font-bold">{copy.importTitle}</h2>
            <p className="mt-3 leading-7 text-slate-300">{copy.importDescription}</p>
            <p className="mt-3 text-sm text-slate-400">{importCandidates.length} · {copy.localJourney}</p>
            {importFeedback && <p role="status" className="mt-4 text-sm text-amber-200">{importFeedback}</p>}
            <div className="mt-6 flex flex-wrap gap-3">
              <button disabled={importing} onClick={() => void importLocalJourneys()} className="rounded-xl bg-[#D4AF37] px-4 py-3 font-bold text-slate-950 disabled:cursor-wait disabled:opacity-60">{importing ? copy.importing : copy.importConfirm}</button>
              <button disabled={importing} onClick={dismissImport} className="rounded-xl border border-slate-700 px-4 py-3 font-semibold text-slate-200 disabled:opacity-60">{copy.importLater}</button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

function ProgressCard({ title, value, percent }: { title: string; value: string; percent: number }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-slate-300">{title}</p>
        <p className="text-sm font-bold text-white">{value}</p>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800" role="progressbar" aria-label={title} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
        <div className="h-full rounded-full bg-gradient-to-r from-blue-600 to-[#D4AF37] transition-all" style={{ width: `${percent}%` }} />
      </div>
      <p className="mt-2 text-right text-xs text-slate-500">{percent}%</p>
    </div>
  );
}
