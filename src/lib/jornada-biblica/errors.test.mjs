import assert from 'node:assert/strict';
import { classifyJourneyRpcError } from './errors.ts';

assert.deepEqual(classifyJourneyRpcError('22023', 'journey.create.rpc'), {
  status: 400, category: 'validation', retryable: false,
  message: 'Os dados enviados para a jornada são inválidos.',
});
assert.equal(classifyJourneyRpcError('23505', 'journey.create.rpc').retryable, false, 'content conflicts are permanent');
assert.equal(classifyJourneyRpcError('P0002', 'chapter.save.rpc').status, 404);
assert.equal(classifyJourneyRpcError('40001', 'journey.snapshot').category, 'snapshot_stale');
assert.equal(classifyJourneyRpcError('57014', 'chapter.save.rpc').retryable, true, 'statement timeouts may be retried with the same operation id');
