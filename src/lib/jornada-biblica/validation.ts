import { LIVROS_BIBLICOS } from '../data/livros-biblicos';
import { createJourneySchedule, isJourneyPlanDays } from './plan-utils';
import type { BibleJourney, JourneyHistoryEvent, JourneyMutation, JourneyNote, JourneyProgress } from './types';

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const isUuid = (value: unknown): value is string => typeof value === 'string' && uuidPattern.test(value);
const isTimestamp = (value: unknown): value is string => typeof value === 'string' && Number.isFinite(Date.parse(value));
const isDate = (value: unknown): value is string => {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
};

export function isJourneyNote(value: unknown, planDays: number): value is JourneyNote {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const note = value as Record<string, unknown>;
  return isUuid(note.id) && Number.isInteger(note.dayNumber)
    && Number(note.dayNumber) >= 1 && Number(note.dayNumber) <= planDays
    && typeof note.body === 'string' && Boolean(note.body.trim()) && note.body.length <= 5000
    && isTimestamp(note.createdAt);
}

function isValidReference(bookNumber: unknown, chapter: unknown): boolean {
  const book = LIVROS_BIBLICOS.find((item) => item.bookNumber === bookNumber);
  return Boolean(book) && Number.isInteger(chapter) && Number(chapter) >= 1
    && Number(chapter) <= (book?.capitulosCount ?? 0);
}

export function isJourneyHistoryEvent(value: unknown): value is JourneyHistoryEvent {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const event = value as Record<string, unknown>;
  return isUuid(event.id) && isValidReference(event.bookNumber, event.chapter)
    && (event.eventType === 'read' || event.eventType === 'unread')
    && isTimestamp(event.occurredAt);
}

function isJourneyProgress(value: unknown): value is JourneyProgress {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const progress = value as Record<string, unknown>;
  return isValidReference(progress.bookNumber, progress.chapter)
    && isTimestamp(progress.readAt) && isTimestamp(progress.updatedAt);
}

export function isBibleJourney(value: unknown): value is BibleJourney {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const journey = value as Partial<BibleJourney>;
  if (!isUuid(journey.id) || !isJourneyPlanDays(journey.planDays) || journey.planVersion !== 1
    || !isDate(journey.startedOn) || !isTimestamp(journey.createdAt)
    || (journey.completedAt !== undefined && journey.completedAt !== null && !isTimestamp(journey.completedAt))
    || !Array.isArray(journey.progress) || !Array.isArray(journey.notes) || !Array.isArray(journey.history)) return false;

  const progressIds = new Set<string>();
  for (const value of journey.progress) {
    if (!isJourneyProgress(value)) return false;
    const progress = value as JourneyProgress;
    const key = `${progress.bookNumber}:${progress.chapter}`;
    if (progressIds.has(key)) return false;
    progressIds.add(key);
  }
  if (journey.completedAt && progressIds.size !== 1189) return false;

  const noteIds = new Set<string>();
  for (const value of journey.notes) {
    if (!isJourneyNote(value, journey.planDays) || noteIds.has(value.id)) return false;
    noteIds.add(value.id);
  }

  const historyIds = new Set<string>();
  for (const value of journey.history) {
    if (!isJourneyHistoryEvent(value) || historyIds.has(value.id)) return false;
    historyIds.add(value.id);
  }
  return true;
}

function stableLegacyEventId(seed: string): string {
  const hash = (input: string) => {
    let value = 2166136261;
    for (let index = 0; index < input.length; index += 1) {
      value ^= input.charCodeAt(index);
      value = Math.imul(value, 16777619);
    }
    return (value >>> 0).toString(16).padStart(8, '0');
  };
  const raw = `${hash(seed)}${hash(`1${seed}`)}${hash(`2${seed}`)}${hash(`3${seed}`)}`.split('');
  raw[12] = '5';
  raw[16] = ((parseInt(raw[16], 16) & 0x3) | 0x8).toString(16);
  const hex = raw.join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

/** Convert the v1 full schedule to compact progress without dropping annotations or events. */
export function migrateLegacyBibleJourney(value: unknown): BibleJourney | null {
  if (isBibleJourney(value)) return value;
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const legacy = value as Record<string, unknown>;
  if (!isUuid(legacy.id) || !isJourneyPlanDays(legacy.planDays) || legacy.planVersion !== 1
    || !isDate(legacy.startedOn) || !isTimestamp(legacy.createdAt)
    || (legacy.completedAt !== undefined && legacy.completedAt !== null && !isTimestamp(legacy.completedAt))
    || !Array.isArray(legacy.chapters) || !Array.isArray(legacy.notes)) return null;

  let schedule;
  try {
    schedule = createJourneySchedule(LIVROS_BIBLICOS, legacy.planDays, legacy.createdAt);
  } catch {
    return null;
  }
  if (legacy.chapters.length !== schedule.length) return null;
  const progress: JourneyProgress[] = [];
  for (let index = 0; index < schedule.length; index += 1) {
    const chapter = legacy.chapters[index] as Record<string, unknown> | null;
    const expected = schedule[index];
    if (!chapter || typeof chapter !== 'object' || Array.isArray(chapter)
      || chapter.bookNumber !== expected.bookNumber || chapter.bookId !== expected.bookId
      || chapter.chapter !== expected.chapter || chapter.dayNumber !== expected.dayNumber
      || (chapter.readAt !== null && !isTimestamp(chapter.readAt)) || !isTimestamp(chapter.updatedAt)) return null;
    if (chapter.readAt !== null) {
      progress.push({
        bookNumber: expected.bookNumber,
        chapter: expected.chapter,
        readAt: chapter.readAt as string,
        updatedAt: chapter.updatedAt as string,
      });
    }
  }
  if (legacy.completedAt && progress.length !== 1189) return null;
  if (!legacy.notes.every((note) => isJourneyNote(note, legacy.planDays as number))) return null;

  let history: JourneyHistoryEvent[];
  if (legacy.history === undefined) {
    history = progress.map((chapter) => ({
      id: stableLegacyEventId(`${legacy.id}:${chapter.bookNumber}:${chapter.chapter}:${chapter.readAt}`),
      bookNumber: chapter.bookNumber,
      chapter: chapter.chapter,
      eventType: 'read',
      occurredAt: chapter.readAt,
    }));
  } else {
    if (!Array.isArray(legacy.history)) return null;
    history = legacy.history.map((event) => {
      if (!event || typeof event !== 'object' || Array.isArray(event)) return null;
      const old = event as Record<string, unknown>;
      const book = LIVROS_BIBLICOS.find((item) => item.bookNumber === old.bookNumber);
      if (!isUuid(old.id) || !book || old.bookId !== book.id || !isValidReference(old.bookNumber, old.chapter)
        || (old.eventType !== 'read' && old.eventType !== 'unread') || !isTimestamp(old.occurredAt)) return null;
      return {
        id: old.id,
        bookNumber: old.bookNumber as number,
        chapter: old.chapter as number,
        eventType: old.eventType,
        occurredAt: old.occurredAt,
      };
    }).filter((event): event is JourneyHistoryEvent => event !== null);
    if (history.length !== legacy.history.length) return null;
  }

  const compact: BibleJourney = {
    id: legacy.id,
    planDays: legacy.planDays,
    planVersion: 1,
    startedOn: legacy.startedOn,
    createdAt: legacy.createdAt,
    completedAt: legacy.completedAt as string | null | undefined,
    progress,
    notes: legacy.notes as JourneyNote[],
    history,
  };
  return isBibleJourney(compact) ? compact : null;
}

export function isJourneyMutation(value: unknown): value is JourneyMutation {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const mutation = value as Record<string, unknown>;
  if (!isUuid(mutation.operationId)) return false;
  if (mutation.action === 'saveJourney') {
    return isBibleJourney(mutation.journey)
      && (mutation.sourceJourneyId === undefined || isUuid(mutation.sourceJourneyId));
  }
  if (mutation.action === 'markChapter') {
    return isUuid(mutation.journeyId) && isValidReference(mutation.bookNumber, mutation.chapter)
      && (mutation.readAt === null || isTimestamp(mutation.readAt)) && isTimestamp(mutation.updatedAt);
  }
  if (mutation.action === 'addNote') {
    if (!isUuid(mutation.journeyId) || !Number.isInteger(mutation.dayNumber) || !mutation.note
      || typeof mutation.note !== 'object' || Array.isArray(mutation.note)) return false;
    const note = mutation.note as Record<string, unknown>;
    return isUuid(note.id) && note.dayNumber === mutation.dayNumber && typeof note.body === 'string'
      && Boolean(note.body.trim()) && note.body.length <= 5000 && isTimestamp(note.createdAt);
  }
  return false;
}
