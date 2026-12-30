import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createJourneySchedule } from './plan-utils.ts';
import { LIVROS_BIBLICOS } from '../data/livros-biblicos.ts';

const require = createRequire(import.meta.url);
const bible = require('../data/biblia_full.json');
const catalog = LIVROS_BIBLICOS;

assert.equal(catalog.length, 66);
assert.equal(Object.keys(bible).length, 66);
assert.equal(catalog.reduce((sum, book) => sum + book.capitulosCount, 0), 1189);
for (const book of catalog) {
  assert.equal(Object.keys(bible[String(book.bookNumber)]).length, book.capitulosCount, `${book.nome} chapter count matches the Bible source`);
}

for (const planDays of [30, 90, 365]) {
  const chapters = createJourneySchedule(catalog, planDays, '2026-11-19T12:00:00.000Z');
  assert.equal(chapters.length, 1189, `${planDays}-day plan includes all chapters`);
  const keys = chapters.map((chapter) => `${chapter.bookNumber}:${chapter.chapter}`);
  assert.equal(new Set(keys).size, 1189, `${planDays}-day plan has no duplicates`);
  assert.equal(chapters[0].bookNumber, 1);
  assert.equal(chapters[0].chapter, 1);
  assert.equal(chapters.at(-1).bookNumber, 66);
  assert.equal(chapters.at(-1).chapter, 22);
  for (let index = 1; index < chapters.length; index += 1) {
    const previous = chapters[index - 1];
    const current = chapters[index];
    assert.ok(current.bookNumber > previous.bookNumber || (current.bookNumber === previous.bookNumber && current.chapter === previous.chapter + 1));
    assert.ok(current.dayNumber >= previous.dayNumber, `${planDays}-day schedule follows canonical order`);
  }
  const counts = Array.from({ length: planDays }, (_, index) => chapters.filter((chapter) => chapter.dayNumber === index + 1).length);
  assert.equal(counts.reduce((sum, count) => sum + count, 0), 1189);
  assert.ok(Math.max(...counts) - Math.min(...counts) <= 1, `${planDays}-day plan is evenly distributed`);
  assert.ok(counts.every((count) => count > 0));
}
