import assert from 'node:assert/strict';
import { blockPendingOperation, preservePendingForRetry } from './pending-operations.ts';

const mutation = { action: 'markChapter', operationId: '11111111-1111-4111-8111-111111111111', journeyId: '22222222-2222-4222-8222-222222222222', bookNumber: 1, chapter: 1, readAt: null, updatedAt: '2026-11-27T12:00:00Z' };
const cache = { version: 2, journeys: [], pending: [mutation] };

const afterTimeout = preservePendingForRetry(cache);
assert.equal(afterTimeout.pending[0].operationId, mutation.operationId, 'timeout retry keeps the same operation id');
assert.equal(afterTimeout.pending.length, 1, 'timeout does not discard the pending operation');
assert.equal(afterTimeout.blockedOperationId, undefined, 'transient failures remain eligible for automatic retry');

const afterPermanentFailure = blockPendingOperation(cache, mutation.operationId);
assert.equal(afterPermanentFailure.pending.length, 1, 'permanent failure also preserves user data');
assert.equal(afterPermanentFailure.blockedOperationId, mutation.operationId, 'permanent failure stops automatic retry loops');
assert.equal(blockPendingOperation(cache, '33333333-3333-4333-8333-333333333333'), cache,
  'unknown failures cannot create stale blockers');
