-- Compact integrity layer for Minha Jornada.
-- Exact book/chapter validation is done against LIVROS_BIBLICOS in the app.
-- Direct RPC callers are constrained to book 1..66 and chapter > 0; this avoids
-- duplicating the Bible catalog while retaining owner and parent-row isolation.

create schema if not exists bh_journey_private;
revoke all on schema bh_journey_private from public, anon, authenticated;

create table if not exists public.bible_journey_history (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  journey_id uuid not null,
  book_number smallint not null check (book_number between 1 and 66),
  chapter smallint not null check (chapter > 0),
  event_type text not null check (event_type in ('read', 'unread')),
  occurred_at timestamptz not null default clock_timestamp(),
  foreign key (user_id, journey_id) references public.bible_journeys(user_id, id) on delete cascade
);

create table if not exists public.bible_journey_user_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null default 0 check (revision >= 0),
  updated_at timestamptz not null default now()
);
create table if not exists public.bible_journey_creations (
  user_id uuid not null references auth.users(id) on delete cascade,
  operation_id uuid not null,
  journey_id uuid not null,
  source_journey_id uuid,
  request_hash text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, operation_id),
  foreign key (user_id, journey_id) references public.bible_journeys(user_id, id) on delete cascade
);
create table if not exists public.bible_journey_imports (
  user_id uuid not null references auth.users(id) on delete cascade,
  source_journey_id uuid not null,
  journey_id uuid not null,
  request_hash text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, source_journey_id),
  unique (user_id, journey_id),
  foreign key (user_id, journey_id) references public.bible_journeys(user_id, id) on delete cascade
);

create index if not exists bible_journey_history_page_idx
  on public.bible_journey_history(user_id, journey_id, occurred_at, id);
insert into public.bible_journey_user_state(user_id)
select distinct user_id from public.bible_journeys on conflict (user_id) do nothing;

create or replace function bh_journey_private.validate_child_owner()
returns trigger language plpgsql security definer
set search_path = pg_catalog, pg_temp
as $$
declare v_days smallint;
begin
  select plan_days into v_days from public.bible_journeys
  where id=new.journey_id and user_id=new.user_id;
  if not found then raise exception 'Journey owner mismatch' using errcode='23503'; end if;
  return new;
end $$;
drop trigger if exists bible_journey_progress_owner on public.bible_journey_progress;
create trigger bible_journey_progress_owner before insert or update on public.bible_journey_progress
for each row execute function bh_journey_private.validate_child_owner();
drop trigger if exists bible_journey_notes_owner on public.bible_journey_notes;
create trigger bible_journey_notes_owner before insert or update on public.bible_journey_notes
for each row execute function bh_journey_private.validate_child_owner();
create or replace function bh_journey_private.validate_note_day()
returns trigger language plpgsql security definer
set search_path = pg_catalog, pg_temp as $$
declare v_days smallint;
begin
  select plan_days into v_days from public.bible_journeys where id=new.journey_id and user_id=new.user_id;
  if not found or new.day_number>v_days then raise exception 'Note day outside plan or owner mismatch' using errcode='23514'; end if;
  return new;
end $$;
drop trigger if exists bible_journey_note_day on public.bible_journey_notes;
create trigger bible_journey_note_day before insert or update on public.bible_journey_notes
for each row execute function bh_journey_private.validate_note_day();
drop trigger if exists bible_journey_history_owner on public.bible_journey_history;
create trigger bible_journey_history_owner before insert or update on public.bible_journey_history
for each row execute function bh_journey_private.validate_child_owner();

create or replace function public.create_or_import_bible_journey(
  p_journey jsonb, p_source_journey_id uuid, p_operation_id uuid
) returns uuid language plpgsql security definer
set search_path = pg_catalog, pg_temp
as $$
declare
  v_user uuid := auth.uid(); v_id uuid; v_hash text := md5(p_journey::text);
  v_old public.bible_journey_creations%rowtype; v_import public.bible_journey_imports%rowtype;
  v_plan smallint; v_progress jsonb; v_note jsonb; v_event jsonb;
begin
  if v_user is null then raise exception 'Authentication required' using errcode='42501'; end if;
  if p_operation_id is null or jsonb_typeof(p_journey)<>'object'
    or jsonb_typeof(p_journey->'progress')<>'array' or jsonb_typeof(p_journey->'notes')<>'array'
    or jsonb_typeof(p_journey->'history')<>'array' then
    raise exception 'Invalid compact journey' using errcode='22023';
  end if;
  v_plan := (p_journey->>'planDays')::smallint;
  if v_plan is null or v_plan not in (30,90,365) or (p_journey->>'planVersion')::integer<>1
    or (p_journey->>'id')::uuid is null then raise exception 'Invalid journey metadata' using errcode='22023'; end if;
  insert into public.bible_journey_user_state(user_id) values(v_user) on conflict do nothing;
  perform 1 from public.bible_journey_user_state where user_id=v_user for update;
  select * into v_old from public.bible_journey_creations where user_id=v_user and operation_id=p_operation_id;
  if found then
    if v_old.request_hash<>v_hash or v_old.source_journey_id is distinct from p_source_journey_id then
      raise exception 'Operation id reused with different request' using errcode='23505';
    end if;
    return v_old.journey_id;
  end if;
  if p_source_journey_id is not null then
    select * into v_import from public.bible_journey_imports where user_id=v_user and source_journey_id=p_source_journey_id;
    if found then
      if v_import.request_hash<>v_hash then raise exception 'Import source already used with different data' using errcode='23505'; end if;
      insert into public.bible_journey_creations(user_id,operation_id,journey_id,source_journey_id,request_hash)
      values(v_user,p_operation_id,v_import.journey_id,p_source_journey_id,v_hash);
      return v_import.journey_id;
    end if;
  end if;

  v_id := (p_journey->>'id')::uuid;
  if exists(select 1 from public.bible_journeys where id=v_id) then
    raise exception 'Journey id already exists' using errcode='23505';
  end if;
  insert into public.bible_journeys(id,user_id,plan_days,plan_version,started_on,created_at,completed_at)
  values(v_id,v_user,v_plan,1,(p_journey->>'startedOn')::date,(p_journey->>'createdAt')::timestamptz,
    nullif(p_journey->>'completedAt','')::timestamptz);
  for v_progress in select value from jsonb_array_elements(p_journey->'progress') loop
    insert into public.bible_journey_progress(user_id,journey_id,book_number,chapter,read_at,updated_at)
    values(v_user,v_id,(v_progress->>'bookNumber')::smallint,(v_progress->>'chapter')::smallint,
      (v_progress->>'readAt')::timestamptz,(v_progress->>'updatedAt')::timestamptz);
  end loop;
  for v_note in select value from jsonb_array_elements(p_journey->'notes') loop
    insert into public.bible_journey_notes(id,user_id,journey_id,day_number,body,created_at)
    values((v_note->>'id')::uuid,v_user,v_id,(v_note->>'dayNumber')::smallint,v_note->>'body',(v_note->>'createdAt')::timestamptz);
  end loop;
  for v_event in select value from jsonb_array_elements(p_journey->'history') loop
    insert into public.bible_journey_history(id,user_id,journey_id,book_number,chapter,event_type,occurred_at)
    values((v_event->>'id')::uuid,v_user,v_id,(v_event->>'bookNumber')::smallint,(v_event->>'chapter')::smallint,
      v_event->>'eventType',(v_event->>'occurredAt')::timestamptz);
  end loop;
  if (select count(*) from public.bible_journey_progress where user_id=v_user and journey_id=v_id)=1189 then
    update public.bible_journeys set completed_at=coalesce(completed_at,now()) where id=v_id and user_id=v_user;
  elsif (p_journey->>'completedAt') is not null then
    raise exception 'Completion requires all 1,189 chapters' using errcode='22023';
  end if;
  insert into public.bible_journey_creations(user_id,operation_id,journey_id,source_journey_id,request_hash)
  values(v_user,p_operation_id,v_id,p_source_journey_id,v_hash);
  if p_source_journey_id is not null then
    insert into public.bible_journey_imports(user_id,source_journey_id,journey_id,request_hash)
    values(v_user,p_source_journey_id,v_id,v_hash);
  end if;
  update public.bible_journey_user_state set revision=revision+1,updated_at=now() where user_id=v_user;
  return v_id;
end $$;

create or replace function public.set_bible_journey_chapter_state(
  p_journey_id uuid,p_book_number smallint,p_chapter smallint,p_read boolean,p_event_id uuid
) returns jsonb language plpgsql security definer
set search_path = pg_catalog, pg_temp
as $$
declare
  v_user uuid := auth.uid(); v_journey public.bible_journeys%rowtype;
  v_event public.bible_journey_history%rowtype; v_time timestamptz := clock_timestamp();
  v_updated timestamptz; v_completed timestamptz;
begin
  if v_user is null then raise exception 'Authentication required' using errcode='42501'; end if;
  if p_book_number not between 1 and 66 or p_chapter<1 or p_event_id is null then raise exception 'Invalid Bible reference' using errcode='22023'; end if;
  insert into public.bible_journey_user_state(user_id) values(v_user) on conflict do nothing;
  perform 1 from public.bible_journey_user_state where user_id=v_user for update;
  select * into v_journey from public.bible_journeys where id=p_journey_id and user_id=v_user for update;
  if not found then raise exception 'Journey not found' using errcode='42501'; end if;
  select * into v_event from public.bible_journey_history where id=p_event_id and user_id=v_user and journey_id=p_journey_id;
  if found then
    if v_event.book_number<>p_book_number or v_event.chapter<>p_chapter or v_event.event_type<>case when p_read then 'read' else 'unread' end then
      raise exception 'Event id reused with different state' using errcode='23505';
    end if;
    v_time := v_event.occurred_at;
  else
    if p_read then
      insert into public.bible_journey_progress(user_id,journey_id,book_number,chapter,read_at,updated_at)
      values(v_user,p_journey_id,p_book_number,p_chapter,v_time,v_time)
      on conflict(journey_id,book_number,chapter) do update set read_at=excluded.read_at,updated_at=excluded.updated_at;
    else
      delete from public.bible_journey_progress where user_id=v_user and journey_id=p_journey_id and book_number=p_book_number and chapter=p_chapter;
    end if;
    insert into public.bible_journey_history(id,user_id,journey_id,book_number,chapter,event_type,occurred_at)
    values(p_event_id,v_user,p_journey_id,p_book_number,p_chapter,case when p_read then 'read' else 'unread' end,v_time);
    update public.bible_journeys set
      completed_at=case when (select count(*) from public.bible_journey_progress where user_id=v_user and journey_id=p_journey_id)=1189
        then coalesce(completed_at,v_time) else null end,
      revision=revision+1
    where id=p_journey_id and user_id=v_user returning completed_at into v_completed;
    update public.bible_journey_user_state set revision=revision+1,updated_at=now() where user_id=v_user;
  end if;
  select read_at,updated_at into v_time,v_updated from public.bible_journey_progress
  where user_id=v_user and journey_id=p_journey_id and book_number=p_book_number and chapter=p_chapter;
  if not found then v_time:=null; v_updated:=clock_timestamp(); end if;
  select completed_at into v_completed from public.bible_journeys where id=p_journey_id and user_id=v_user;
  return jsonb_build_object('bookNumber',p_book_number,'chapter',p_chapter,'readAt',v_time,'updatedAt',v_updated,
    'eventAt',(select occurred_at from public.bible_journey_history where id=p_event_id),'completedAt',v_completed);
end $$;

create or replace function public.add_bible_journey_note(p_journey_id uuid,p_note jsonb)
returns jsonb language plpgsql security definer
set search_path = pg_catalog, pg_temp
as $$
declare v_user uuid := auth.uid(); v_note public.bible_journey_notes%rowtype; v_existing public.bible_journey_notes%rowtype;
begin
  if v_user is null then raise exception 'Authentication required' using errcode='42501'; end if;
  if jsonb_typeof(p_note)<>'object' then raise exception 'Invalid note' using errcode='22023'; end if;
  insert into public.bible_journey_user_state(user_id) values(v_user) on conflict do nothing;
  perform 1 from public.bible_journey_user_state where user_id=v_user for update;
  select * into v_existing from public.bible_journey_notes where id=(p_note->>'id')::uuid and user_id=v_user and journey_id=p_journey_id;
  if found then
    if v_existing.body<>p_note->>'body' or v_existing.day_number<>(p_note->>'dayNumber')::smallint
      or v_existing.created_at<>(p_note->>'createdAt')::timestamptz then
      raise exception 'Note id reused with different data' using errcode='23505';
    end if;
    v_note:=v_existing;
  else
    insert into public.bible_journey_notes(id,user_id,journey_id,day_number,body,created_at)
    values((p_note->>'id')::uuid,v_user,p_journey_id,(p_note->>'dayNumber')::smallint,p_note->>'body',(p_note->>'createdAt')::timestamptz)
    returning * into v_note;
    update public.bible_journeys set revision=revision+1 where id=p_journey_id and user_id=v_user;
    if not found then raise exception 'Journey not found' using errcode='42501'; end if;
    update public.bible_journey_user_state set revision=revision+1,updated_at=now() where user_id=v_user;
  end if;
  return jsonb_build_object('id',v_note.id,'dayNumber',v_note.day_number,'body',v_note.body,'createdAt',v_note.created_at);
end $$;

create or replace function bh_journey_private.snapshot_row(p_user uuid,p_id uuid,p_cursor jsonb,p_size integer,p_include boolean)
returns jsonb language plpgsql set search_path=pg_catalog,pg_temp as $$
declare
  j public.bible_journeys%rowtype; v_notes jsonb:='[]'; v_history jsonb:='[]'; v_progress jsonb:='[]';
  n_count integer; h_count integer; n_cursor jsonb; h_cursor jsonb;
  n_done boolean:=coalesce((p_cursor->>'notesDone')::boolean,false);
  h_done boolean:=coalesce((p_cursor->>'historyDone')::boolean,false);
  n_time timestamptz:=nullif(p_cursor #>> '{notes,createdAt}','')::timestamptz;
  n_id uuid:=nullif(p_cursor #>> '{notes,id}','')::uuid;
  h_time timestamptz:=nullif(p_cursor #>> '{history,occurredAt}','')::timestamptz;
  h_id uuid:=nullif(p_cursor #>> '{history,id}','')::uuid;
begin
  select * into j from public.bible_journeys where id=p_id and user_id=p_user;
  if not found then return null; end if;
  select coalesce(jsonb_agg(jsonb_build_object('bookNumber',book_number,'chapter',chapter,'readAt',read_at,'updatedAt',updated_at) order by book_number,chapter),'[]')
  into v_progress from public.bible_journey_progress where user_id=p_user and journey_id=p_id;
  if not n_done then
    with page as (select * from public.bible_journey_notes where user_id=p_user and journey_id=p_id
      and (n_time is null or (created_at,id)>(n_time,n_id)) order by created_at,id limit p_size+1)
    select count(*),coalesce(jsonb_agg(jsonb_build_object('id',x.id,'dayNumber',x.day_number,'body',x.body,'createdAt',x.created_at) order by x.created_at,x.id) filter(where x.rn<=p_size),'[]')
    into n_count,v_notes from (select page.*,row_number() over(order by created_at,id) rn from page) x;
    if n_count>p_size then select jsonb_build_object('createdAt',v_notes->(p_size-1)->>'createdAt','id',v_notes->(p_size-1)->>'id') into n_cursor;
    else n_done:=true; end if;
  end if;
  if not h_done then
    with page as (select * from public.bible_journey_history where user_id=p_user and journey_id=p_id
      and (h_time is null or (occurred_at,id)>(h_time,h_id)) order by occurred_at,id limit p_size+1)
    select count(*),coalesce(jsonb_agg(jsonb_build_object('id',x.id,'bookNumber',x.book_number,'chapter',x.chapter,'eventType',x.event_type,'occurredAt',x.occurred_at) order by x.occurred_at,x.id) filter(where x.rn<=p_size),'[]')
    into h_count,v_history from (select page.*,row_number() over(order by occurred_at,id) rn from page) x;
    if h_count>p_size then select jsonb_build_object('occurredAt',v_history->(p_size-1)->>'occurredAt','id',v_history->(p_size-1)->>'id') into h_cursor;
    else h_done:=true; end if;
  end if;
  return jsonb_build_object('id',j.id,'planDays',j.plan_days,'planVersion',j.plan_version,'startedOn',j.started_on,
    'createdAt',j.created_at,'completedAt',j.completed_at,'journeyRevision',j.revision,'progress',v_progress,
    'notes',v_notes,'history',v_history,'notesCursor',n_cursor,'historyCursor',h_cursor,
    'hasMoreNotes',n_cursor is not null,'hasMoreHistory',h_cursor is not null,'notesDone',n_done,'historyDone',h_done);
end $$;

create or replace function public.read_bible_journey_snapshot(
  p_journey_id uuid default null,p_cursor jsonb default '{}'::jsonb,p_page_size integer default 50,p_include_chapters boolean default true
) returns jsonb language plpgsql security definer
set search_path=pg_catalog,pg_temp as $$
declare
  v_user uuid:=auth.uid(); v_revision bigint; v_expected bigint:=nullif(p_cursor->>'userRevision','')::bigint;
  v_created timestamptz:=nullif(p_cursor #>> '{journey,createdAt}','')::timestamptz;
  v_id uuid:=nullif(p_cursor #>> '{journey,id}','')::uuid; v_size integer:=greatest(1,least(coalesce(p_page_size,50),50));
  v_journeys jsonb:='[]'; v_more boolean:=false; v_cursor jsonb; v_item record; v_count integer:=0;
begin
  if v_user is null then raise exception 'Authentication required' using errcode='42501'; end if;
  insert into public.bible_journey_user_state(user_id) values(v_user) on conflict do nothing;
  select revision into v_revision from public.bible_journey_user_state where user_id=v_user for share;
  if v_expected is not null and v_expected<>v_revision then raise exception 'Snapshot changed; restart pagination' using errcode='40001'; end if;
  if p_journey_id is not null then
    perform 1 from public.bible_journeys where id=p_journey_id and user_id=v_user for share;
    if found then v_journeys:=jsonb_build_array(bh_journey_private.snapshot_row(v_user,p_journey_id,p_cursor,v_size,true)); end if;
  else
    for v_item in select id,created_at from public.bible_journeys where user_id=v_user
      and (v_created is null or (created_at,id)<(v_created,v_id)) order by created_at desc,id desc limit 3 loop
      v_count:=v_count+1;
      if v_count>2 then v_more:=true; exit; end if;
      perform 1 from public.bible_journeys where id=v_item.id and user_id=v_user for share;
      v_journeys:=v_journeys||jsonb_build_array(bh_journey_private.snapshot_row(v_user,v_item.id,'{}',v_size,true));
      v_cursor:=jsonb_build_object('userRevision',v_revision,'journey',jsonb_build_object('createdAt',v_item.created_at,'id',v_item.id));
    end loop;
  end if;
  return jsonb_build_object('userRevision',v_revision,'journeys',v_journeys,'hasMoreJourneys',v_more,
    'journeyCursor',case when v_more then v_cursor else null end);
end $$;

alter table public.bible_journey_history enable row level security;
alter table public.bible_journey_user_state enable row level security;
alter table public.bible_journey_creations enable row level security;
alter table public.bible_journey_imports enable row level security;
revoke all on public.bible_journeys,public.bible_journey_progress,public.bible_journey_notes,
  public.bible_journey_history,public.bible_journey_user_state,public.bible_journey_creations,public.bible_journey_imports
  from anon,authenticated;
grant select on public.bible_journeys,public.bible_journey_progress,public.bible_journey_notes,public.bible_journey_history to authenticated;

drop policy if exists "Users read their own Bible journey history" on public.bible_journey_history;
create policy "Users read their own Bible journey history" on public.bible_journey_history
  for select to authenticated using ((select auth.uid())=user_id);

revoke all on function public.create_or_import_bible_journey(jsonb,uuid,uuid) from public,anon;
revoke all on function public.set_bible_journey_chapter_state(uuid,smallint,smallint,boolean,uuid) from public,anon;
revoke all on function public.add_bible_journey_note(uuid,jsonb) from public,anon;
revoke all on function public.read_bible_journey_snapshot(uuid,jsonb,integer,boolean) from public,anon;
grant execute on function public.create_or_import_bible_journey(jsonb,uuid,uuid) to authenticated;
grant execute on function public.set_bible_journey_chapter_state(uuid,smallint,smallint,boolean,uuid) to authenticated;
grant execute on function public.add_bible_journey_note(uuid,jsonb) to authenticated;
grant execute on function public.read_bible_journey_snapshot(uuid,jsonb,integer,boolean) to authenticated;
