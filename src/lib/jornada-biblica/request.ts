export async function fetchJourneyJson(
  input: RequestInfo | URL,
  init: RequestInit = {},
  timeoutMs = 20000,
): Promise<{ response: Response; body: unknown }> {
  const controller = new AbortController();
  const onAbort = () => controller.abort(init.signal?.reason);
  if (init.signal?.aborted) onAbort();
  else init.signal?.addEventListener('abort', onAbort, { once: true });

  const timeout = setTimeout(
    () => controller.abort(new DOMException('Journey request timed out.', 'AbortError')),
    timeoutMs,
  );
  try {
    const response = await fetch(input, { ...init, signal: controller.signal });
    const body = await response.json().catch((error: unknown) => {
      if (controller.signal.aborted) throw error;
      return null;
    });
    return { response, body };
  } finally {
    clearTimeout(timeout);
    init.signal?.removeEventListener('abort', onAbort);
  }
}
