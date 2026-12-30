import assert from 'node:assert/strict';
import { createJourney } from './plans.ts';
import { addJourneyNote, chapterReaderHref, cloneJourneyForImport, getCurrentPlanDay, getDailyProgress, getJourneyChapters, getNextUnreadChapter, getReadingDates, getReadingStreak, getTotalProgress, isJourneyCompleted, isPlanCalendarEnded, updateChapterReadState } from './progress.ts';
import { LIVROS_BIBLICOS } from '../data/livros-biblicos.ts';

const journey = createJourney('journey-test', 30, '2026-11-10', '2026-11-10T15:00:00.000Z');
const schedule = getJourneyChapters(journey);
assert.equal(schedule.length, 1189, 'the full canonical program is derived in memory');
assert.equal(journey.progress.length, 0, 'new journeys store no unread schedule rows');
const first = schedule[0];
let current = updateChapterReadState(journey, first.bookNumber, first.chapter, '2026-11-10T15:00:00.000Z', '2026-11-10T15:00:00.000Z', '00000000-0000-4000-8000-000000000001');
assert.equal(current.progress.length, 1, 'marking read stores one sparse progress row');
assert.equal(getTotalProgress(current).read, 1);
assert.equal(getDailyProgress(current, first.dayNumber).read, 1);
assert.equal(getNextUnreadChapter(current)?.chapter, 2);
assert.equal(chapterReaderHref(first), '/biblia?livro=gn&capitulo=1');

const reconciled = updateChapterReadState(current, 1, 1, first.readAt, first.updatedAt,
  '00000000-0000-4000-8000-000000000001', '2026-11-10T15:00:03.000Z');
assert.equal(reconciled.history[0].occurredAt, '2026-11-10T15:00:03.000Z');
current = updateChapterReadState(reconciled, 1, 1, null, '2026-11-10T16:00:00.000Z', '00000000-0000-4000-8000-000000000002');
assert.equal(current.progress.length, 0, 'unmarking removes the progress row');
assert.deepEqual(current.history.map((event) => event.eventType), ['read', 'unread']);

current = updateChapterReadState(current, 1, 1, '2026-11-10T15:00:00.000Z', '2026-11-10T15:00:00.000Z');
current = updateChapterReadState(current, 1, 2, '2026-11-11T15:00:00.000Z', '2026-11-11T15:00:00.000Z');
current = updateChapterReadState(current, 1, 3, '2026-11-12T15:00:00.000Z', '2026-11-12T15:00:00.000Z');
assert.deepEqual(getReadingDates(current), ['2026-11-10', '2026-11-11', '2026-11-12']);
assert.equal(getReadingStreak(current, new Date('2026-11-12T18:00:00.000Z')), 3);
assert.equal(getCurrentPlanDay(current, new Date('2026-11-14T15:00:00.000Z')), 5);
assert.equal(isPlanCalendarEnded(current, new Date('2026-12-15T15:00:00.000Z')), true);
assert.equal(isJourneyCompleted(current), false, 'elapsed plan does not imply completion');

const allRead = LIVROS_BIBLICOS.flatMap((book) => Array.from({ length: book.capitulosCount }, (_, index) => ({
  bookNumber: book.bookNumber, chapter: index + 1, readAt: '2026-12-15T15:00:00.000Z', updatedAt: '2026-12-15T15:00:00.000Z',
})));
const completed = { ...current, progress: allRead };
assert.equal(isJourneyCompleted(completed), true, 'completion requires all 1,189 sparse read rows');
const last = schedule.at(-1);
const almost = { ...completed, progress: allRead.slice(0, -1), completedAt: null };
const done = updateChapterReadState(almost, last.bookNumber, last.chapter, '2026-12-15T16:00:00.000Z', '2026-12-15T16:00:00.000Z');
assert.equal(done.completedAt, '2026-12-15T16:00:00.000Z');

current = addJourneyNote(current, { id: 'note-a', dayNumber: 1, body: 'Reflection', createdAt: '2026-11-10T16:00:00.000Z' });
current = addJourneyNote(current, { id: 'note-b', dayNumber: 1, body: 'Second note', createdAt: '2026-11-10T17:00:00.000Z' });
assert.equal(current.notes.length, 2);
const imported = cloneJourneyForImport(current, (() => { let sequence = 0; return () => `generated-${++sequence}`; })());
assert.notEqual(imported.id, current.id);
assert.deepEqual(imported.progress, current.progress, 'sparse chapter state survives import');
assert.deepEqual(imported.notes.map((note) => note.body), current.notes.map((note) => note.body));
assert.notEqual(imported.notes[0].id, current.notes[0].id);
