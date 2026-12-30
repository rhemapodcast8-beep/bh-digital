import assert from 'node:assert/strict';
import { fetchJourneyJson } from './request.ts';

const originalFetch = globalThis.fetch;
try {
  let responseSignal;
  globalThis.fetch = async (_input, init = {}) => {
    responseSignal = init.signal;
    return {
      ok: true,
      json: () => new Promise((_resolve, reject) => {
        init.signal.addEventListener('abort', () => reject(init.signal.reason), { once: true });
      }),
    };
  };
  await assert.rejects(fetchJourneyJson('/api/jornada-biblica', {}, 10), (error) => error.name === 'AbortError');
  assert.equal(responseSignal.aborted, true, 'timeout aborts while the response body is being read');

  globalThis.fetch = async (_input, init = {}) => {
    responseSignal = init.signal;
    return { ok: true, json: async () => ({ success: true }) };
  };
  const result = await fetchJourneyJson('/api/jornada-biblica', {}, 10);
  assert.deepEqual(result.body, { success: true });
  await new Promise((resolve) => setTimeout(resolve, 20));
  assert.equal(responseSignal.aborted, false, 'completed response clears its timeout');
} finally {
  globalThis.fetch = originalFetch;
}
