import type { JourneyCatalogBook, JourneyChapter, JourneyPlanDays } from './types';

export const TOTAL_BIBLE_CHAPTERS = 1189;

export function isJourneyPlanDays(value: unknown): value is JourneyPlanDays {
  return value === 30 || value === 90 || value === 365;
}

export function createJourneySchedule(
  catalog: JourneyCatalogBook[],
  planDays: JourneyPlanDays,
  startedAt: string,
): JourneyChapter[] {
  if (catalog.length !== 66) {
    throw new Error('O catálogo bíblico precisa conter os 66 livros.');
  }

  const orderedBooks = [...catalog].sort((a, b) => (a.bookNumber ?? 0) - (b.bookNumber ?? 0));
  let totalChapters = 0;
  orderedBooks.forEach((book, index) => {
    if (typeof book.bookNumber !== 'number' || book.bookNumber !== index + 1
      || !Number.isInteger(book.capitulosCount) || book.capitulosCount < 1) {
      throw new Error('O catálogo bíblico não está completo na ordem canônica.');
    }
    totalChapters += book.capitulosCount;
  });

  if (totalChapters !== TOTAL_BIBLE_CHAPTERS) {
    throw new Error(`O catálogo bíblico precisa conter ${TOTAL_BIBLE_CHAPTERS} capítulos.`);
  }

  const chapters: JourneyChapter[] = [];
  let chapterIndex = 0;
  for (const book of orderedBooks) {
    const bookNumber = book.bookNumber as number;
    for (let chapter = 1; chapter <= book.capitulosCount; chapter += 1) {
      chapters.push({
        bookNumber,
        bookId: book.id,
        bookName: book.nome,
        chapter,
        dayNumber: Math.floor((chapterIndex * planDays) / totalChapters) + 1,
        readAt: null,
        updatedAt: startedAt,
      });
      chapterIndex += 1;
    }
  }

  return chapters;
}
