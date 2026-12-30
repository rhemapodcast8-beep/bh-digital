import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function createSupabaseServerClient(options: { requestTimeoutMs?: number } = {}) {
  const cookieStore = await cookies();

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

  const requestTimeoutMs = options.requestTimeoutMs;
  const timeoutFetch: typeof fetch | undefined = requestTimeoutMs !== undefined
    ? (input, init = {}) => {
        const timeoutSignal = AbortSignal.timeout(requestTimeoutMs);
        const signal = init.signal ? AbortSignal.any([init.signal, timeoutSignal]) : timeoutSignal;
        return fetch(input, { ...init, signal });
      }
    : undefined;

  return createServerClient(
    url,
    key,
    {
      ...(timeoutFetch ? { global: { fetch: timeoutFetch } } : {}),
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Server component — mutations will be handled by middleware
          }
        },
      },
    }
  );
}
