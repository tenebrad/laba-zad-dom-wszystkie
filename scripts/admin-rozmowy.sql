-- Lekcja 11. Tylko liczniki, bez tytułów i wiadomości. Uruchom w SQL Editor.
begin;
alter table public.conversations enable row level security;

create or replace function public.admin_conversation_counts(period_start timestamptz, period_end timestamptz)
returns jsonb
language sql stable security invoker
set search_path = ''
as $$
  select jsonb_build_object(
    'daily', coalesce((
      select jsonb_object_agg(d.day, d.amount) from (
        select (created_at at time zone 'Europe/Warsaw')::date as day, count(*) as amount
        from public.conversations
        where user_id is not null and created_at >= period_start and created_at < period_end
        group by 1
      ) d
    ), '{}'::jsonb),
    'accounts', coalesce((
      select jsonb_object_agg(a.user_id, a.amount) from (
        select user_id, count(*) as amount
        from public.conversations where user_id is not null group by user_id
      ) a
    ), '{}'::jsonb)
  );
$$;

revoke all on function public.admin_conversation_counts(timestamptz, timestamptz) from public, anon, authenticated;
grant execute on function public.admin_conversation_counts(timestamptz, timestamptz) to service_role;
commit;
