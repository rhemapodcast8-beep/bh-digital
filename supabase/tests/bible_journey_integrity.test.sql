-- Isolated Supabase pgTAP suite. Never run against production.
-- Exact book chapter counts are validated in app code from LIVROS_BIBLICOS;
-- direct authenticated RPCs enforce only the documented generic bounds.
begin;
select no_plan();

insert into auth.users(id,aud,role,email,encrypted_password,email_confirmed_at,raw_app_meta_data,raw_user_meta_data,created_at,updated_at)
values
 ('11111111-1111-4111-8111-111111111111','authenticated','authenticated','journey-test-1@example.invalid','',now(),'{}','{}',now(),now()),
 ('22222222-2222-4222-8222-222222222222','authenticated','authenticated','journey-test-2@example.invalid','',now(),'{}','{}',now(),now())
on conflict(id) do nothing;

select set_config('request.jwt.claim.sub','11111111-1111-4111-8111-111111111111',true);
set local role authenticated;

select is(public.create_or_import_bible_journey(
  '{"id":"aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa","planDays":30,"planVersion":1,"startedOn":"2026-11-27","createdAt":"2026-11-27T12:00:00Z","completedAt":null,"progress":[],"notes":[],"history":[]}'::jsonb,
  null,'01010101-0101-4101-8101-010101010101'),
  'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa'::uuid,'RPC creates a compact journey');
select is((select count(*) from public.bible_journey_progress where journey_id='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa'),0::bigint,
  'new journey stores no unread schedule rows');
select is(jsonb_array_length((public.read_bible_journey_snapshot('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa')->'journeys'->0)->'progress'),0,
  'snapshot returns compact progress instead of the full plan');
select ok(not ((public.read_bible_journey_snapshot('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa')->'journeys'->0) ? 'chapters'),
  'snapshot has no chapters schedule property');

select is((public.set_bible_journey_chapter_state('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',1,1,true,'02020202-0202-4202-8202-020202020202')->>'readAt') is not null,
  true,'read action records server timestamp');
select is((select count(*) from public.bible_journey_progress where journey_id='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa'),1::bigint,
  'only the chapter marked read is persisted');
select is((public.set_bible_journey_chapter_state('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',1,1,false,'03030303-0303-4303-8303-030303030303')->>'readAt') is null,
  true,'unread action removes active progress');
select is((select count(*) from public.bible_journey_progress where journey_id='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa'),0::bigint,
  'unread chapter has no progress row');
select is((select count(*) from public.bible_journey_history where journey_id='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa'),2::bigint,
  'read and unread events remain in history');
select is((public.set_bible_journey_chapter_state('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',1,1,false,'03030303-0303-4303-8303-030303030303')->>'eventAt') is not null,
  true,'replaying an event idempotently returns the prior event');

select is(public.add_bible_journey_note('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
  '{"id":"04040404-0404-4404-8404-040404040404","dayNumber":1,"body":"reflection","createdAt":"2026-11-27T12:00:00Z"}'::jsonb)->>'body',
  'reflection','authenticated note RPC stores the annotation');
select is(public.add_bible_journey_note('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
  '{"id":"04040404-0404-4404-8404-040404040404","dayNumber":1,"body":"reflection","createdAt":"2026-11-27T12:00:00Z"}'::jsonb)->>'body',
  'reflection','note retry is idempotent');
select is((select count(*) from public.bible_journey_notes where journey_id='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa'),1::bigint,
  'note retry does not duplicate records');

select is(public.create_or_import_bible_journey(
  '{"id":"bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb","planDays":90,"planVersion":1,"startedOn":"2026-11-27","createdAt":"2026-11-27T12:00:00Z","completedAt":null,"progress":[],"notes":[],"history":[]}'::jsonb,
  'cccccccc-cccc-4ccc-8ccc-cccccccccccc','05050505-0505-4505-8505-050505050505'),
  'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb'::uuid,'import creates the account copy');
select is(public.create_or_import_bible_journey(
  '{"id":"bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb","planDays":90,"planVersion":1,"startedOn":"2026-11-27","createdAt":"2026-11-27T12:00:00Z","completedAt":null,"progress":[],"notes":[],"history":[]}'::jsonb,
  'cccccccc-cccc-4ccc-8ccc-cccccccccccc','05050505-0505-4505-8505-050505050505'),
  'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb'::uuid,'repeated import returns the original journey');

select throws_ok(
  $$insert into public.bible_journeys(id,user_id,plan_days,plan_version,started_on) values('eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee',auth.uid(),30,1,'2026-11-27')$$,
  '42501',null,'authenticated clients cannot write journey tables directly');
reset role;
select set_config('request.jwt.claim.sub','22222222-2222-4222-8222-222222222222',true);
set local role authenticated;
select is((select count(*) from public.bible_journeys where id='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa'),0::bigint,
  'RLS hides another user journey');
select ok(has_function_privilege('authenticated','public.set_bible_journey_chapter_state(uuid,smallint,smallint,boolean,uuid)','EXECUTE')
  and not has_function_privilege('anon','public.set_bible_journey_chapter_state(uuid,smallint,smallint,boolean,uuid)','EXECUTE'),
  'authenticated role alone can execute the state RPC');
select * from finish();
rollback;
