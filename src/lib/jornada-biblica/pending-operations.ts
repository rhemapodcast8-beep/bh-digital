import type { AccountJourneyCache } from './types';

export function blockPendingOperation(cache: AccountJourneyCache, operationId: string): AccountJourneyCache {
  return cache.pending.some((mutation) => mutation.operationId === operationId)
    ? { ...cache, blockedOperationId: operationId }
    : cache;
}

export function preservePendingForRetry(cache: AccountJourneyCache): AccountJourneyCache {
  return cache;
}
