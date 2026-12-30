import assert from 'node:assert/strict';
import { fetchAllPages } from './pagination.ts';

const rows = Array.from({ length: 2505 }, (_, index) => index);
const ranges = [];
const loaded = await fetchAllPages(async (from, to) => {
  ranges.push([from, to]);
  return { data: rows.slice(from, to + 1), error: null };
}, (error) => { throw error; });
assert.equal(loaded.length, 2505, 'all rows beyond 1,000 are returned');
assert.deepEqual(ranges, [[0, 999], [1000, 1999], [2000, 2999]]);
await assert.rejects(() => fetchAllPages(async () => ({ data: null, error: { code: 'network' } }), (error) => { throw Error(error.code); }), /network/);
