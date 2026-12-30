import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

const { SUPABASE_TEST_URL, SUPABASE_TEST_ANON_KEY, SUPABASE_TEST_ACCESS_TOKEN, SUPABASE_TEST_JOURNEY_ID } = process.env;
if (!SUPABASE_TEST_URL || !SUPABASE_TEST_ANON_KEY || !SUPABASE_TEST_ACCESS_TOKEN || !SUPABASE_TEST_JOURNEY_ID) {
  console.log('SKIP concurrent Supabase test: disposable project URL, anon key, user token, and seeded journey are required.');
  process.exit(0);
}

const baseUrl = SUPABASE_TEST_URL.replace(/\/$/, '');
const headers = {
  apikey: SUPABASE_TEST_ANON_KEY,
  authorization: `Bearer ${SUPABASE_TEST_ACCESS_TOKEN}`,
  'content-type': 'application/json',
};
const rpcResponse = async (name, args) => fetch(`${baseUrl}/rest/v1/rpc/${name}`, {
  method: 'POST', headers, body: JSON.stringify(args),
});
const rpc = async (name, args) => {
  const response = await rpcResponse(name, args);
  assert.equal(response.ok, true, `RPC ${name} returned HTTP ${response.status}`);
  return response.json();
};

const readAllPages = async (journeyId) => {
  const first = await rpc('read_bible_journey_snapshot', { p_journey_id: journeyId });
  assert.equal(first.journeys.length, 1, 'the seeded journey is readable by its owner');
  const journey = first.journeys[0];
  assert.ok(Number.isSafeInteger(first.userRevision), 'snapshot returns the global user revision');
  assert.ok(Number.isSafeInteger(journey.journeyRevision), 'snapshot returns the individual journey revision separately');
  const notes = new Map(journey.notes.map((note) => [note.id, note]));
  const history = new Map(journey.history.map((event) => [event.id, event]));
  let noteRowsReceived = journey.notes.length;
  let historyRowsReceived = journey.history.length;
  let pageInfo = journey;
  while (pageInfo.hasMoreNotes || pageInfo.hasMoreHistory) {
    const cursor = {
      userRevision: first.userRevision,
      ...(pageInfo.notesCursor ? { notes: pageInfo.notesCursor } : {}),
      ...(pageInfo.historyCursor ? { history: pageInfo.historyCursor } : {}),
      notesDone: pageInfo.notesDone,
      historyDone: pageInfo.historyDone,
    };
    const page = await rpc('read_bible_journey_snapshot', {
      p_journey_id: journeyId,
      p_cursor: cursor,
      p_include_chapters: false,
    });
    assert.equal(page.userRevision, first.userRevision, 'all event pages belong to one global user revision');
    assert.equal(page.journeys.length, 1);
    pageInfo = page.journeys[0];
    noteRowsReceived += pageInfo.notes.length;
    historyRowsReceived += pageInfo.history.length;
    for (const note of pageInfo.notes) notes.set(note.id, note);
    for (const event of pageInfo.history) history.set(event.id, event);
  }
  assert.equal(noteRowsReceived, notes.size, 'note pagination neither duplicates nor skips rows');
  assert.equal(historyRowsReceived, history.size, 'history pagination neither duplicates nor skips events');
  assert.equal(pageInfo.notesDone, true, 'note pagination reaches its completion marker');
  assert.equal(pageInfo.historyDone, true, 'history pagination reaches its completion marker');
  return {
    ...journey,
    userRevision: first.userRevision,
    journeyRevision: journey.journeyRevision,
    notes: [...notes.values()],
    history: [...history.values()],
  };
};

// Treat the first result as lost and retry the identical import request. The
// source ID, operation ID and complete journey payload stay stable.
const existingJourney = await readAllPages(SUPABASE_TEST_JOURNEY_ID);
const sourceJourneyId = randomUUID();
const operationId = randomUUID();
const importedJourney = {
  ...existingJourney,
  id: randomUUID(),
  notes: [
    ...existingJourney.notes.map((note) => ({ ...note, id: randomUUID() })),
    ...Array.from({ length: 55 }, (_, index) => ({
      id: randomUUID(),
      dayNumber: 1,
      body: `import pagination fixture ${index}`,
      createdAt: new Date(Date.now() + index).toISOString(),
    })),
  ],
  history: existingJourney.history.map((event) => ({ ...event, id: randomUUID() })),
};
const importArgs = { p_journey: importedJourney, p_source_journey_id: sourceJourneyId, p_operation_id: operationId };
await rpc('create_or_import_bible_journey', importArgs); // response intentionally discarded
const retriedImportId = await rpc('create_or_import_bible_journey', importArgs);
assert.equal(retriedImportId, importedJourney.id, 'retry after a lost response returns the original imported journey');
const changedPayload = { ...importedJourney, createdAt: new Date(Date.parse(importedJourney.createdAt) + 1000).toISOString() };
const collision = await rpcResponse('create_or_import_bible_journey', { ...importArgs, p_journey: changedPayload });
assert.equal(collision.status, 409, 'reusing an operation ID with changed content is rejected');
const importedSnapshot = await readAllPages(retriedImportId);
assert.equal(importedSnapshot.id, importedJourney.id, 'the import result is readable');
assert.notEqual(importedSnapshot.userRevision, importedSnapshot.journeyRevision,
  'a newly created journey keeps its individual revision separate from the advanced global revision');

const operationIds = [randomUUID(), randomUUID()];
await Promise.all([
  rpc('set_bible_journey_chapter_state', {
    p_journey_id: SUPABASE_TEST_JOURNEY_ID, p_book_number: 1, p_chapter: 1, p_read: true, p_event_id: operationIds[0],
  }),
  rpc('set_bible_journey_chapter_state', {
    p_journey_id: SUPABASE_TEST_JOURNEY_ID, p_book_number: 1, p_chapter: 1, p_read: false, p_event_id: operationIds[1],
  }),
]);

// More than 1,000 child records exercise bounded cursor pages in the disposable fixture.
for (let start = 0; start < 1001; start += 25) {
  await Promise.all(Array.from({ length: Math.min(25, 1001 - start) }, (_, offset) => {
    const index = start + offset;
    return rpc('add_bible_journey_note', {
      p_journey_id: SUPABASE_TEST_JOURNEY_ID,
      p_note: {
        id: randomUUID(),
        dayNumber: 1,
        body: `pagination fixture ${index}`,
        createdAt: new Date(Date.now() + index).toISOString(),
      },
    });
  }));
}
await Promise.all(Array.from({ length: 55 }, (_, index) => rpc('set_bible_journey_chapter_state', {
  p_journey_id: SUPABASE_TEST_JOURNEY_ID,
  p_book_number: 1,
  p_chapter: 1,
  p_read: index % 2 === 0,
  p_event_id: randomUUID(),
})));

const firstEventPage = await rpc('read_bible_journey_snapshot', {
  p_journey_id: SUPABASE_TEST_JOURNEY_ID,
  p_include_chapters: false,
});
const firstEventJourney = firstEventPage.journeys[0];
assert.ok(firstEventJourney.hasMoreNotes, 'the fixture requires a continuation page');
const staleCursor = {
  userRevision: firstEventPage.userRevision,
  ...(firstEventJourney.notesCursor ? { notes: firstEventJourney.notesCursor } : {}),
  ...(firstEventJourney.historyCursor ? { history: firstEventJourney.historyCursor } : {}),
  notesDone: firstEventJourney.notesDone,
  historyDone: firstEventJourney.historyDone,
};
await rpc('add_bible_journey_note', {
  p_journey_id: SUPABASE_TEST_JOURNEY_ID,
  p_note: {
    id: randomUUID(),
    dayNumber: 1,
    body: 'revision invalidation fixture',
    createdAt: new Date(Date.now() + 2000).toISOString(),
  },
});
const stalePage = await rpcResponse('read_bible_journey_snapshot', {
  p_journey_id: SUPABASE_TEST_JOURNEY_ID,
  p_cursor: staleCursor,
  p_include_chapters: false,
});
assert.equal(stalePage.status, 409, 'a real global revision change invalidates the previous page cursor');

const snapshot = await readAllPages(SUPABASE_TEST_JOURNEY_ID);
assert.ok(snapshot.progress.length <= 1189, 'snapshot returns only chapters marked read');
assert.equal(snapshot.chapters, undefined, 'snapshot omits the derived 1,189-chapter schedule');
assert.equal(snapshot.notes.length, existingJourney.notes.length + 1002,
  'snapshot returns the original notes, all 1,001 new notes, and the revision fixture');
assert.equal(new Set(snapshot.notes.map((note) => note.id)).size, snapshot.notes.length, 'note pages do not duplicate records');
assert.equal(snapshot.history.length, existingJourney.history.length + 57,
  'history pagination returns both concurrent updates and all 55 additional events');
assert.equal(new Set(snapshot.history.map((event) => event.id)).size, snapshot.history.length, 'history pages do not duplicate events');
console.log('PASS import retry/collision, concurrent state RPCs, and complete keyset pagination beyond 1,000 related rows.');
