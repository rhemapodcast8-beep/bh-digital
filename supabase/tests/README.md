# Minha Jornada database tests

Run `supabase test db` only against an isolated local or disposable Supabase project after reviewing the migration state. The SQL suite creates temporary auth users inside a transaction and rolls its changes back. This suite has **not** been executed during the local implementation.

The compact schema stores journey metadata, read progress rows, notes, history, import mappings, and compact request fingerprints. It does not store the Bible catalog or the full 1,189-chapter schedule. The SQL tests check sparse progress, read/unread history, authenticated RPCs, idempotent creation/import, direct table write denial, and cross-user RLS.

`concurrent-chapter-state.mjs` performs writes to its configured project and is an integration test. Do not run it except with an explicitly disposable project and a dedicated journey. It sends concurrent chapter-state RPCs, checks stable operation retries, and exercises keyset pagination across related rows. Its environment variable names are `SUPABASE_TEST_URL`, `SUPABASE_TEST_ANON_KEY`, `SUPABASE_TEST_ACCESS_TOKEN`, and `SUPABASE_TEST_JOURNEY_ID`.

Without a database copy of the 66-book catalog, the database can validate that book numbers are between 1 and 66 and chapter numbers are positive, but it cannot validate each book's exact maximum chapter. The API and interface validate exact references against `LIVROS_BIBLICOS`. Direct authenticated RPC callers remain constrained to their own journey by `auth.uid()`, RLS, RPC ownership checks, and composite owner/journey foreign keys.
