import assert from 'node:assert/strict';
import { createJourneySchedule } from './plan-utils.ts';
import { isBibleJourney, isJourneyMutation, migrateLegacyBibleJourney } from './validation.ts';
import { LIVROS_BIBLICOS } from '../data/livros-biblicos.ts';

const uuid = (n) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
const createdAt = '2026-11-19T15:00:00.000Z';
const compact = (planDays) => ({ id: uuid(planDays), planDays, planVersion: 1, startedOn: '2026-11-19', createdAt, completedAt: null, progress: [], notes: [], history: [] });

for (const planDays of [30, 90, 365]) {
  const journey = compact(planDays);
  assert.equal(isBibleJourney(journey), true, `${planDays}-day compact plan validates`);
  assert.equal(isBibleJourney({ ...journey, progress: [{ bookNumber: 1, chapter: 1, readAt: createdAt, updatedAt: createdAt }] }), true);
  assert.equal(isBibleJourney({ ...journey, progress: [{ bookNumber: 1, chapter: 1, readAt: createdAt, updatedAt: createdAt }, { bookNumber: 1, chapter: 1, readAt: createdAt, updatedAt: createdAt }] }), false, 'duplicate read states are rejected');
  assert.equal(isBibleJourney({ ...journey, progress: [{ bookNumber: 1, chapter: 999, readAt: createdAt, updatedAt: createdAt }] }), false, 'book chapter bounds use shared catalog');
  assert.equal(isBibleJourney({ ...journey, history: [{ id: uuid(90), bookNumber: 1, chapter: 1, eventType: 'unread', occurredAt: createdAt }] }), true);
  assert.equal(isBibleJourney({ ...journey, history: undefined }), false, 'new compact contract requires event history');
}

const oldSchedule = createJourneySchedule(LIVROS_BIBLICOS, 30, createdAt);
oldSchedule[0] = { ...oldSchedule[0], readAt: createdAt };
const legacy = { id: uuid(30), planDays: 30, planVersion: 1, startedOn: '2026-11-19', createdAt, chapters: oldSchedule, notes: [] };
const migrated = migrateLegacyBibleJourney(legacy);
assert.ok(migrated);
assert.equal(migrated.progress.length, 1, 'v1 schedule becomes one persisted read state');
assert.equal(migrated.progress[0].bookNumber, 1);
assert.equal(migrated.history.length, 1, 'missing old history is reconstructed from checked chapters');
assert.equal(migrateLegacyBibleJourney(legacy)?.progress.length, migrated.progress.length, 'migration is deterministic and idempotent');
assert.equal(migrateLegacyBibleJourney({ ...legacy, chapters: oldSchedule.slice(1) }), null, 'incomplete legacy data is retained for quarantine handling');

assert.equal(LIVROS_BIBLICOS.length, 66);
assert.equal(LIVROS_BIBLICOS.reduce((sum, book) => sum + book.capitulosCount, 0), 1189);
assert.equal(isJourneyMutation({ action: 'saveJourney', operationId: uuid(13), journey: compact(30) }), true, 'API accepts a compact journey');
assert.equal(isJourneyMutation({ action: 'markChapter', operationId: uuid(12), journeyId: uuid(10), bookNumber: 1, chapter: 1, readAt: null, updatedAt: createdAt }), true);
assert.equal(isJourneyMutation({ action: 'markChapter', journeyId: uuid(10), bookNumber: 1, chapter: 1, readAt: null, updatedAt: createdAt }), false, 'operation without stable id is rejected');
