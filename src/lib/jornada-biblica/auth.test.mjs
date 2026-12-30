import assert from 'node:assert/strict';
import { AuthApiError, AuthSessionMissingError } from '@supabase/supabase-js';
import { resolveJourneyAuth } from './auth.ts';

assert.deepEqual(resolveJourneyAuth(null, {
  name: 'AuthSessionMissingError',
  code: undefined,
  message: 'Auth session missing!',
}), { userId: null, failed: false }, 'explicit missing session is a visitor');

assert.deepEqual(resolveJourneyAuth(null, new AuthSessionMissingError()), { userId: null, failed: false });
assert.deepEqual(resolveJourneyAuth({ id: 'user-123' }, null), { userId: 'user-123', failed: false });
assert.deepEqual(resolveJourneyAuth(null, new AuthApiError('Service unavailable', 503, 'server_error')), { userId: null, failed: true });
assert.deepEqual(resolveJourneyAuth(null, new Error('Auth session missing!')), { userId: null, failed: true });
assert.deepEqual(resolveJourneyAuth(null, { name: 'AuthSessionMissingError', message: 'Different error' }), { userId: null, failed: true });
