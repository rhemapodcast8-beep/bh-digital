-- Minha Jornada stores only user data and chapters actually marked as read.
-- Bible book names, chapter counts, and the complete schedule are derived by the app.
create table if not exists public.bible_journeys (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  plan_days smallint not null check (plan_days in (30, 90, 365)),
  plan_version smallint not null default 1 check (plan_version = 1),
  started_on date not null,
  created_at timestamptz not null default now(),
  completed_at timestamptz,
  revision bigint not null default 0 check (revision >= 0),
  unique (user_id, id)
);

create table if not exists public.bible_journey_progress (
  journey_id uuid not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  book_number smallint not null check (book_number between 1 and 66),
  chapter smallint not null check (chapter > 0),
  read_at timestamptz not null,
  updated_at timestamptz not null default now(),
  primary key (journey_id, book_number, chapter),
  foreign key (user_id, journey_id) references public.bible_journeys(user_id, id) on delete cascade
);

create table if not exists public.bible_journey_notes (
  id uuid primary key,
  journey_id uuid not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  day_number smallint not null check (day_number > 0),
  body text not null check (length(trim(body)) between 1 and 5000),
  created_at timestamptz not null default now(),
  foreign key (user_id, journey_id) references public.bible_journeys(user_id, id) on delete cascade
);

create index if not exists bible_journeys_snapshot_page_idx
  on public.bible_journeys(user_id, created_at desc, id desc);
create index if not exists bible_journey_progress_read_at_idx
  on public.bible_journey_progress(user_id, read_at)
  where read_at is not null;
create index if not exists bible_journey_notes_page_idx
  on public.bible_journey_notes(user_id, journey_id, created_at, id);

alter table public.bible_journeys enable row level security;
alter table public.bible_journey_progress enable row level security;
alter table public.bible_journey_notes enable row level security;

revoke all on public.bible_journeys, public.bible_journey_progress, public.bible_journey_notes from anon, authenticated;

drop policy if exists "Users read their own Bible journeys" on public.bible_journeys;
create policy "Users read their own Bible journeys" on public.bible_journeys
  for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "Users read their own Bible journey progress" on public.bible_journey_progress;
create policy "Users read their own Bible journey progress" on public.bible_journey_progress
  for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "Users read their own Bible journey notes" on public.bible_journey_notes;
create policy "Users read their own Bible journey notes" on public.bible_journey_notes
  for select to authenticated using ((select auth.uid()) = user_id);
