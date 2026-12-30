import { LIVROS_BIBLICOS } from '../data/livros-biblicos';
import type { BibleJourney, JourneyChapter, JourneyHistoryEvent, JourneyNote } from './types';
import { TOTAL_BIBLE_CHAPTERS, createJourneySchedule } from './plan-utils';

export const JOURNEY_TIME_ZONE = 'America/Sao_Paulo';

export function dateInJourneyTimeZone(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: JOURNEY_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((item) => item.type === type)?.value ?? '';
  return `${part('year')}-${part('month')}-${part('day')}`;
}

function dayNumberFromDate(startedOn: string, date: Date): number {
  const today = dateInJourneyTimeZone(date);
  const startUtc = Date.parse(`${startedOn}T00:00:00.000Z`);
  const todayUtc = Date.parse(`${today}T00:00:00.000Z`);
  return Math.floor((todayUtc - startUtc) / 86_400_000) + 1;
}

export function getCurrentPlanDay(journey: BibleJourney, date = new Date()): number {
  return Math.min(journey.planDays, Math.max(1, dayNumberFromDate(journey.startedOn, date)));
}

export function isPlanCalendarEnded(journey: BibleJourney, date = new Date()): boolean {
  return dayNumberFromDate(journey.startedOn, date) > journey.planDays;
}

/** Build the complete display schedule in memory and overlay the sparse read states. */
export function getJourneyChapters(journey: BibleJourney): JourneyChapter[] {
  const states = new Map(journey.progress.map((item) => [`${item.bookNumber}:${item.chapter}`, item]));
  return createJourneySchedule(LIVROS_BIBLICOS, journey.planDays, journey.createdAt).map((chapter) => {
    const state = states.get(`${chapter.bookNumber}:${chapter.chapter}`);
    return state ? { ...chapter, readAt: state.readAt, updatedAt: state.updatedAt } : chapter;
  });
}

export function isJourneyCompleted(journey: BibleJourney): boolean {
  return journey.progress.length === TOTAL_BIBLE_CHAPTERS;
}

export function getDayChapters(journey: BibleJourney, dayNumber: number): JourneyChapter[] {
  return getJourneyChapters(journey).filter((chapter) => chapter.dayNumber === dayNumber);
}

export function getDailyProgress(journey: BibleJourney, dayNumber: number) {
  const chapters = getDayChapters(journey, dayNumber);
  const read = chapters.filter((chapter) => chapter.readAt !== null).length;
  return { read, total: chapters.length, percent: chapters.length ? Math.round((read / chapters.length) * 100) : 0 };
}

export function getTotalProgress(journey: BibleJourney) {
  return {
    read: journey.progress.length,
    total: TOTAL_BIBLE_CHAPTERS,
    percent: Math.round((journey.progress.length / TOTAL_BIBLE_CHAPTERS) * 100),
  };
}

export function getNextUnreadChapter(journey: BibleJourney): JourneyChapter | null {
  return getJourneyChapters(journey).find((chapter) => chapter.readAt === null) ?? null;
}

export function getReadingDates(journey: BibleJourney): string[] {
  return [...new Set(journey.progress.map((chapter) => dateInJourneyTimeZone(new Date(chapter.readAt))))].sort();
}

export function getReadingStreak(journey: BibleJourney, now = new Date()): number {
  const readingDates = new Set(getReadingDates(journey));
  const today = dateInJourneyTimeZone(now);
  const yesterdayDate = new Date(`${today}T00:00:00.000Z`);
  yesterdayDate.setUTCDate(yesterdayDate.getUTCDate() - 1);
  const yesterday = yesterdayDate.toISOString().slice(0, 10);
  let cursor = readingDates.has(today) ? today : yesterday;
  if (!readingDates.has(cursor)) return 0;

  let streak = 0;
  while (readingDates.has(cursor)) {
    streak += 1;
    const previous = new Date(`${cursor}T00:00:00.000Z`);
    previous.setUTCDate(previous.getUTCDate() - 1);
    cursor = previous.toISOString().slice(0, 10);
  }
  return streak;
}

export function updateChapterReadState(
  journey: BibleJourney,
  bookNumber: number,
  chapterNumber: number,
  readAt: string | null,
  updatedAt: string,
  eventId?: string,
  eventOccurredAt?: string,
): BibleJourney {
  const canonicalBook = LIVROS_BIBLICOS.find((book) => book.bookNumber === bookNumber);
  if (!canonicalBook || chapterNumber < 1 || chapterNumber > canonicalBook.capitulosCount) return journey;

  const progressKey = `${bookNumber}:${chapterNumber}`;
  const current = journey.progress.find((item) => `${item.bookNumber}:${item.chapter}` === progressKey);
  const history = [...(journey.history ?? [])];
  let historyChanged = false;
  if (eventId) {
    const historyIndex = history.findIndex((event) => event.id === eventId);
    if (historyIndex === -1) {
      history.push({
        id: eventId,
        bookNumber,
        chapter: chapterNumber,
        eventType: readAt === null ? 'unread' : 'read',
        occurredAt: eventOccurredAt ?? updatedAt,
      });
      historyChanged = true;
    } else if (history[historyIndex].occurredAt !== (eventOccurredAt ?? updatedAt)) {
      history[historyIndex] = { ...history[historyIndex], occurredAt: eventOccurredAt ?? updatedAt };
      historyChanged = true;
    }
  }

  const stateChanged = readAt === null ? Boolean(current) : current?.readAt !== readAt;
  if (!stateChanged && !historyChanged) return journey;
  const progress = stateChanged
    ? readAt === null
      ? journey.progress.filter((item) => `${item.bookNumber}:${item.chapter}` !== progressKey)
      : current
        ? journey.progress.map((item) => `${item.bookNumber}:${item.chapter}` === progressKey ? { ...item, readAt, updatedAt } : item)
        : [...journey.progress, { bookNumber, chapter: chapterNumber, readAt, updatedAt }].sort((a, b) => a.bookNumber - b.bookNumber || a.chapter - b.chapter)
    : journey.progress;
  const completed = progress.length === TOTAL_BIBLE_CHAPTERS;
  return {
    ...journey,
    progress,
    ...(historyChanged ? { history } : {}),
    completedAt: completed ? journey.completedAt ?? updatedAt : null,
  };
}

export function addJourneyNote(journey: BibleJourney, note: JourneyNote): BibleJourney {
  if (journey.notes.some((existing) => existing.id === note.id)) return journey;
  return { ...journey, notes: [...journey.notes, note].sort((a, b) => a.createdAt.localeCompare(b.createdAt)) };
}

export function mergeSavedJourney(journeys: BibleJourney[], saved: BibleJourney, optimisticId?: string): BibleJourney[] {
  const withoutOptimisticCopy = optimisticId && optimisticId !== saved.id
    ? journeys.filter((journey) => journey.id !== optimisticId)
    : journeys;
  if (withoutOptimisticCopy.some((journey) => journey.id === saved.id)) {
    return withoutOptimisticCopy.map((journey) => journey.id === saved.id ? saved : journey);
  }
  return [saved, ...withoutOptimisticCopy];
}

export function cloneJourneyForImport(journey: BibleJourney, createId: () => string): BibleJourney {
  const history: JourneyHistoryEvent[] = journey.history ?? journey.progress.map((chapter) => ({
    id: createId(),
    bookNumber: chapter.bookNumber,
    chapter: chapter.chapter,
    eventType: 'read',
    occurredAt: chapter.readAt,
  }));
  return {
    ...journey,
    id: createId(),
    progress: journey.progress.map((chapter) => ({ ...chapter })),
    notes: journey.notes.map((note) => ({ ...note, id: createId() })),
    history: history.map((event) => ({ ...event, id: createId() })),
  };
}

export function chapterReaderHref(chapter: JourneyChapter): string {
  return `/biblia?livro=${encodeURIComponent(chapter.bookId)}&capitulo=${chapter.chapter}`;
}
