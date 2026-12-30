import type { AccountJourneyCache, BibleJourney, GuestJourneyStorage, JourneyMutation } from './types';
import { isBibleJourney, isJourneyMutation, migrateLegacyBibleJourney } from './validation';

const GUEST_V1_KEY = '@BHDigital:MinhaJornada:guest:v1';
const GUEST_V2_KEY = '@BHDigital:MinhaJornada:guest:v2';
const ACCOUNT_V1_PREFIX = '@BHDigital:MinhaJornada:account:v1:';
const ACCOUNT_V2_PREFIX = '@BHDigital:MinhaJornada:account:v2:';
const QUARANTINE_PREFIX = '@BHDigital:MinhaJornada:quarantine:v1:';

export function emptyGuestJourneyStorage(): GuestJourneyStorage {
  return { version: 2, journeys: [], importedByAccount: {} };
}

function quarantine(key: string, raw: string): void {
  if (typeof window === 'undefined') return;
  try {
    const quarantineKey = `${QUARANTINE_PREFIX}${key}`;
    if (window.localStorage.getItem(quarantineKey) === null) window.localStorage.setItem(quarantineKey, raw);
  } catch { /* Keep the source key intact when storage is unavailable. */ }
}

function safeObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function safeGet(key: string): string | null {
  try { return typeof window === 'undefined' ? null : window.localStorage.getItem(key); } catch { return null; }
}

function parseRaw(key: string, raw: string | null): unknown {
  if (!raw) return null;
  try { return JSON.parse(raw) as unknown; } catch { quarantine(key, raw); return null; }
}

function validImportMap(value: unknown): value is Record<string, string[]> {
  if (!safeObject(value)) return false;
  const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return Object.entries(value).every(([userId, ids]) => uuid.test(userId)
    && Array.isArray(ids) && ids.every((id) => typeof id === 'string' && uuid.test(id)));
}

function convertJourneys(values: unknown[]): { journeys: BibleJourney[]; preserved: unknown[] } {
  const journeys: BibleJourney[] = [];
  const preserved: unknown[] = [];
  const seen = new Set<string>();
  for (const value of values) {
    const converted = migrateLegacyBibleJourney(value);
    if (!converted || seen.has(converted.id)) preserved.push(value);
    else { seen.add(converted.id); journeys.push(converted); }
  }
  return { journeys, preserved };
}

function persistGuest(data: GuestJourneyStorage): void {
  try { window.localStorage.setItem(GUEST_V2_KEY, JSON.stringify(data)); } catch { /* The in-memory journey remains usable. */ }
}

export function readGuestJourneyStorage(): GuestJourneyStorage {
  if (typeof window === 'undefined') return emptyGuestJourneyStorage();
  const v2Raw = safeGet(GUEST_V2_KEY);
  const v2 = parseRaw(GUEST_V2_KEY, v2Raw);
  if (safeObject(v2) && v2.version === 2 && Array.isArray(v2.journeys)) {
    const converted = convertJourneys(v2.journeys);
    const importMap = validImportMap(v2.importedByAccount) ? v2.importedByAccount : {};
    const preservedRecords = [
      ...(Array.isArray(v2.preservedRecords) ? v2.preservedRecords : []),
      ...converted.preserved,
      ...(v2.importedByAccount !== undefined && !validImportMap(v2.importedByAccount) ? [{ importedByAccount: v2.importedByAccount }] : []),
    ];
    const result: GuestJourneyStorage = { version: 2, journeys: converted.journeys, importedByAccount: importMap, ...(preservedRecords.length ? { preservedRecords } : {}) };
    if (JSON.stringify(result) !== v2Raw) persistGuest(result);
    return result;
  }

  const v1Raw = safeGet(GUEST_V1_KEY);
  const legacy = parseRaw(GUEST_V1_KEY, v1Raw);
  if (!safeObject(legacy) || legacy.version !== 1 || !Array.isArray(legacy.journeys)) {
    const source = v1Raw || v2Raw;
    return source ? { ...emptyGuestJourneyStorage(), preservedRecords: [{ storage: 'guest-cache', quarantined: true }] } : emptyGuestJourneyStorage();
  }
  const converted = convertJourneys(legacy.journeys);
  const importMap = validImportMap(legacy.importedByAccount) ? legacy.importedByAccount : {};
  const preservedRecords = [
    ...converted.preserved,
    ...(legacy.importedByAccount !== undefined && !validImportMap(legacy.importedByAccount) ? [{ importedByAccount: legacy.importedByAccount }] : []),
    ...(v2Raw ? [{ storage: 'guest-v2-cache', quarantined: true }] : []),
  ];
  const result: GuestJourneyStorage = {
    version: 2,
    journeys: converted.journeys,
    importedByAccount: importMap,
    ...(preservedRecords.length ? { preservedRecords } : {}),
  };
  // Write the compact envelope to v2 first; replace v1 only after successful conversion.
  persistGuest(result);
  try { window.localStorage.setItem(GUEST_V1_KEY, JSON.stringify(result)); } catch { /* v2 remains the authoritative migrated copy. */ }
  return result;
}

export function writeGuestJourneyStorage(data: GuestJourneyStorage): void {
  if (typeof window === 'undefined') return;
  const safe: GuestJourneyStorage = {
    version: 2,
    journeys: data.journeys.filter(isBibleJourney),
    importedByAccount: validImportMap(data.importedByAccount) ? data.importedByAccount : {},
    ...(data.preservedRecords?.length ? { preservedRecords: data.preservedRecords } : {}),
  };
  persistGuest(safe);
}

function accountKey(prefix: string, userId: string): string { return `${prefix}${userId}`; }

function withOperationId(value: unknown): unknown {
  if (!safeObject(value) || typeof value.operationId === 'string') return value;
  try { return { ...value, operationId: crypto.randomUUID() }; } catch { return value; }
}

function convertPending(values: unknown[]): { pending: JourneyMutation[]; preserved: unknown[] } {
  const withIds = values.map((raw) => {
    const value = withOperationId(raw);
    if (safeObject(value) && value.action === 'saveJourney') {
      const journey = migrateLegacyBibleJourney(value.journey);
      return journey ? { ...value, journey } : value;
    }
    return value;
  });
  const counts = new Map<string, number>();
  for (const item of withIds) if (isJourneyMutation(item)) counts.set(item.operationId, (counts.get(item.operationId) ?? 0) + 1);
  const pending: JourneyMutation[] = [];
  const preserved: unknown[] = [];
  withIds.forEach((item, index) => {
    if (isJourneyMutation(item) && counts.get(item.operationId) === 1) pending.push(item);
    else preserved.push(values[index]);
  });
  return { pending, preserved };
}

function persistAccount(userId: string, data: AccountJourneyCache): void {
  try { window.localStorage.setItem(accountKey(ACCOUNT_V2_PREFIX, userId), JSON.stringify(data)); } catch { /* The session can continue without local persistence. */ }
}

export function readAccountJourneyCache(userId: string): AccountJourneyCache {
  const empty: AccountJourneyCache = { version: 2, journeys: [], pending: [] };
  if (typeof window === 'undefined') return empty;
  const v2Key = accountKey(ACCOUNT_V2_PREFIX, userId);
  const v2Raw = safeGet(v2Key);
  const v2 = parseRaw(v2Key, v2Raw);
  if (safeObject(v2) && v2.version === 2 && Array.isArray(v2.journeys) && Array.isArray(v2.pending)) {
    const journeys = convertJourneys(v2.journeys);
    const pending = convertPending(v2.pending);
    const blocked = typeof v2.blockedOperationId === 'string' && pending.pending.some((item) => item.operationId === v2.blockedOperationId)
      ? v2.blockedOperationId : undefined;
    const preservedRecords = [
      ...(Array.isArray(v2.preservedRecords) ? v2.preservedRecords : []),
      ...journeys.preserved,
      ...pending.preserved,
      ...(v2.blockedOperationId !== undefined && !blocked ? [{ blockedOperationId: v2.blockedOperationId }] : []),
    ];
    const result: AccountJourneyCache = {
      version: 2, journeys: journeys.journeys, pending: pending.pending,
      ...(blocked ? { blockedOperationId: blocked } : {}),
      ...(preservedRecords.length ? { preservedRecords } : {}),
    };
    if (JSON.stringify(result) !== v2Raw) persistAccount(userId, result);
    return result;
  }

  const v1Key = accountKey(ACCOUNT_V1_PREFIX, userId);
  const v1Raw = safeGet(v1Key);
  const legacy = parseRaw(v1Key, v1Raw);
  if (!safeObject(legacy) || legacy.version !== 1 || !Array.isArray(legacy.journeys) || !Array.isArray(legacy.pending)) {
    const source = v1Raw || v2Raw;
    return source ? { ...empty, preservedRecords: [{ storage: 'account-cache', quarantined: true }] } : empty;
  }
  const journeys = convertJourneys(legacy.journeys);
  const pending = convertPending(legacy.pending);
  const blocked = typeof legacy.blockedOperationId === 'string' && pending.pending.some((item) => item.operationId === legacy.blockedOperationId)
    ? legacy.blockedOperationId : undefined;
  const preservedRecords = [
    ...journeys.preserved,
    ...pending.preserved,
    ...(legacy.blockedOperationId !== undefined && !blocked ? [{ blockedOperationId: legacy.blockedOperationId }] : []),
    ...(v2Raw ? [{ storage: 'account-v2-cache', quarantined: true }] : []),
  ];
  const result: AccountJourneyCache = {
    version: 2, journeys: journeys.journeys, pending: pending.pending,
    ...(blocked ? { blockedOperationId: blocked } : {}),
    ...(preservedRecords.length ? { preservedRecords } : {}),
  };
  // Replace the full v1 snapshot only after compact data and pending ops were converted.
  persistAccount(userId, result);
  try { window.localStorage.setItem(v1Key, JSON.stringify(result)); } catch { /* v2 remains the authoritative migrated copy. */ }
  return result;
}

export function writeAccountJourneyCache(userId: string, data: AccountJourneyCache): void {
  if (typeof window === 'undefined') return;
  const journeys = data.journeys.filter(isBibleJourney);
  const pending = data.pending.filter(isJourneyMutation);
  const blocked = data.blockedOperationId && pending.some((item) => item.operationId === data.blockedOperationId)
    ? data.blockedOperationId : undefined;
  persistAccount(userId, {
    version: 2, journeys, pending,
    ...(blocked ? { blockedOperationId: blocked } : {}),
    ...(data.preservedRecords?.length ? { preservedRecords: data.preservedRecords } : {}),
  });
}
