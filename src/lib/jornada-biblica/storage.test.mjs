import assert from 'node:assert/strict';
import { readAccountJourneyCache, readGuestJourneyStorage } from './storage.ts';
import { createJourneySchedule } from './plan-utils.ts';
import { LIVROS_BIBLICOS } from '../data/livros-biblicos.ts';

const values = new Map();
globalThis.window = { localStorage: {
  getItem: (key) => values.get(key) ?? null,
  setItem: (key, value) => values.set(key, value),
} };
const oldJourney = (id) => {
  const createdAt = '2026-11-19T15:00:00.000Z';
  const chapters = createJourneySchedule(LIVROS_BIBLICOS, 30, createdAt);
  chapters[0] = { ...chapters[0], readAt: createdAt };
  return { id, planDays: 30, planVersion: 1, startedOn: '2026-11-19', createdAt, chapters, notes: [], history: [] };
};

const malformedGuestKey = '@BHDigital:MinhaJornada:guest:v1';
const malformedGuest = '{not-json';
values.set(malformedGuestKey, malformedGuest);
const malformedGuestResult = readGuestJourneyStorage();
assert.equal(malformedGuestResult.version, 2);
assert.equal(malformedGuestResult.preservedRecords.length, 1, 'corrupt cache is visible as preserved recovery data');
assert.equal(values.get(malformedGuestKey), malformedGuest, 'corrupt v1 guest data stays in place');
assert.ok([...values.keys()].some((key) => key.startsWith('@BHDigital:MinhaJornada:quarantine:v1:')));

const guestKey = '@BHDigital:MinhaJornada:guest:v1';
const guestId = '00000000-0000-4000-8000-000000000030';
const accountId = '11111111-1111-4111-8111-111111111111';
const oldGuest = { version: 1, journeys: [oldJourney(guestId), { corrupt: true }], importedByAccount: { [accountId]: [guestId] } };
values.set(guestKey, JSON.stringify(oldGuest));
const migratedGuest = readGuestJourneyStorage();
assert.equal(migratedGuest.version, 2);
assert.equal(migratedGuest.journeys.length, 1);
assert.equal(migratedGuest.journeys[0].progress.length, 1, 'guest read markers become sparse progress');
assert.deepEqual(migratedGuest.importedByAccount[accountId], [guestId], 'guest import tracking is retained');
assert.equal(migratedGuest.preservedRecords.length, 1, 'unconvertible guest records are preserved');
assert.equal(JSON.parse(values.get(guestKey)).version, 2, 'v1 key is compacted after the v2 copy is durable');
assert.equal(JSON.parse(values.get(guestKey)).journeys[0].chapters, undefined, 'old full schedule is no longer stored after conversion');
assert.equal(readGuestJourneyStorage().journeys[0].progress.length, 1, 'repeated migration does not duplicate progress');

const userId = '22222222-2222-4222-8222-222222222222';
const accountV1Key = `@BHDigital:MinhaJornada:account:v1:${userId}`;
const accountV2Key = `@BHDigital:MinhaJornada:account:v2:${userId}`;
const oldAccountJourney = oldJourney('00000000-0000-4000-8000-000000000031');
const saveMutation = { action: 'saveJourney', operationId: '33333333-3333-4333-8333-333333333333', journey: oldJourney('00000000-0000-4000-8000-000000000032') };
const markMutation = { action: 'markChapter', operationId: '44444444-4444-4444-8444-444444444444', journeyId: oldAccountJourney.id, bookNumber: 1, chapter: 1, readAt: '2026-11-19T15:00:00.000Z', updatedAt: '2026-11-19T15:00:00.000Z' };
const oldAccount = { version: 1, journeys: [oldAccountJourney], pending: [saveMutation, markMutation, { impossible: true }] };
values.set(accountV1Key, JSON.stringify(oldAccount));
const migratedAccount = readAccountJourneyCache(userId);
assert.equal(migratedAccount.version, 2);
assert.equal(migratedAccount.journeys[0].progress.length, 1);
assert.equal(migratedAccount.pending.length, 2, 'valid pending saves and chapter updates survive');
assert.equal(migratedAccount.pending[0].journey.progress.length, 1, 'pending v1 create payload is compacted');
assert.equal(migratedAccount.preservedRecords.length, 1, 'invalid pending operations are preserved');
assert.equal(JSON.parse(values.get(accountV1Key)).version, 2, 'account v1 key is compacted after successful conversion');
assert.equal(JSON.parse(values.get(accountV1Key)).pending[0].journey.chapters, undefined, 'pending create payload is compact in storage');
assert.equal(readAccountJourneyCache(userId).pending.length, 2, 'repeated conversion is idempotent');
assert.ok(values.has(accountV2Key));
