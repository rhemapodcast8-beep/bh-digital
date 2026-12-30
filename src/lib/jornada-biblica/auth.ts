export interface JourneyAuthResolution {
  userId: string | null;
  failed: boolean;
}

export function resolveJourneyAuth(
  user: { id: string } | null | undefined,
  error: unknown,
): JourneyAuthResolution {
  if (isMissingJourneySession(error)) return { userId: null, failed: false };
  if (error) return { userId: null, failed: true };
  return { userId: user?.id ?? null, failed: false };
}

function isMissingJourneySession(error: unknown): boolean {
  if (typeof error !== 'object' || error === null) return false;
  const details = error as { name?: unknown; message?: unknown };
  return details.name === 'AuthSessionMissingError' && details.message === 'Auth session missing!';
}
