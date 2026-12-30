export const JOURNEY_PLAN_DAYS = [30, 90, 365] as const;

export type JourneyPlanDays = (typeof JOURNEY_PLAN_DAYS)[number];

export interface JourneyCatalogBook {
  id: string;
  bookNumber?: number;
  nome: string;
  capitulosCount: number;
}

export interface JourneyChapter {
  bookNumber: number;
  bookId: string;
  bookName: string;
  chapter: number;
  dayNumber: number;
  readAt: string | null;
  updatedAt: string;
}

/** A single persisted read state. Unread chapters are derived and have no row. */
export interface JourneyProgress {
  bookNumber: number;
  chapter: number;
  readAt: string;
  updatedAt: string;
}

export interface JourneyNote {
  id: string;
  dayNumber: number;
  body: string;
  createdAt: string;
}

export interface JourneyHistoryEvent {
  id: string;
  bookNumber: number;
  chapter: number;
  eventType: 'read' | 'unread';
  occurredAt: string;
}

export interface BibleJourney {
  id: string;
  planDays: JourneyPlanDays;
  planVersion: 1;
  startedOn: string;
  createdAt: string;
  completedAt?: string | null;
  progress: JourneyProgress[];
  notes: JourneyNote[];
  history?: JourneyHistoryEvent[];
  sourceJourneyId?: string;
}

export interface GuestJourneyStorage {
  version: 2;
  journeys: BibleJourney[];
  importedByAccount: Record<string, string[]>;
  preservedRecords?: unknown[];
}

export type JourneyMutation =
  | { action: 'saveJourney'; operationId: string; sourceJourneyId?: string; journey: BibleJourney }
  | {
      action: 'markChapter';
      operationId: string;
      journeyId: string;
      bookNumber: number;
      chapter: number;
      readAt: string | null;
      updatedAt: string;
    }
  | { action: 'addNote'; operationId: string; journeyId: string; dayNumber: number; note: JourneyNote };

export interface AccountJourneyCache {
  version: 2;
  journeys: BibleJourney[];
  pending: JourneyMutation[];
  blockedOperationId?: string;
  preservedRecords?: unknown[];
}

export interface JourneySnapshotCursor {
  userRevision: number;
  journey?: { createdAt: string; id: string };
  notes?: { createdAt: string; id: string };
  history?: { occurredAt: string; id: string };
  notesDone?: boolean;
  historyDone?: boolean;
}

export interface JourneyEventPageInfo {
  userRevision: number;
  journeyRevision: number;
  notesCursor: { createdAt: string; id: string } | null;
  historyCursor: { occurredAt: string; id: string } | null;
  hasMoreNotes: boolean;
  hasMoreHistory: boolean;
  notesDone: boolean;
  historyDone: boolean;
}
