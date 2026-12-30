-- Tylko odczyt. W Supabase SQL Editor porównaj wiersz dla 7 lub 30 dni.
-- Stawki kontrolne odpowiadają lib/admin-prices.ts w dniu przygotowania zapytania.
with granice as (
  select dni, (now() at time zone 'Europe/Warsaw')::date as dzis
  from (values (7), (30)) zakres(dni)
), okres as (
  select dni, (dzis + 1 - dni)::timestamp at time zone 'Europe/Warsaw' as od,
         (dzis + 1)::timestamp at time zone 'Europe/Warsaw' as do_dnia
  from granice
)
select p.dni,
  (select count(*) from auth.users u
    where u.created_at >= p.od and u.created_at < p.do_dnia) as nowe_konta,
  (select count(*) from public.conversations c
    where c.user_id is not null and c.created_at >= p.od and c.created_at < p.do_dnia) as rozmowy,
  t.*
from okres p cross join lateral (
  select coalesce(sum(input_tokens),0) as wejsciowe,
         coalesce(sum(output_tokens),0) as wyjsciowe,
         coalesce(sum(input_tokens + output_tokens),0) as tokeny,
         sum(koszt) as szacunek_usd,
         count(*) - count(koszt) as wywolania_bez_wyceny
  from (
    select u.input_tokens, u.output_tokens,
      case
        when u.input_tokens + u.output_tokens = 0 then null
        when u.model = 'google/gemini-3.8-flash'
          then (u.input_tokens * 0.75 + u.output_tokens * 3.75) / 1000000
        when u.model = 'openai/text-embedding-3-small' and u.output_tokens = 0
          then u.input_tokens * 0.02 / 1000000
      end as koszt
    from public.api_usage u where u.created_at >= p.od and u.created_at < p.do_dnia
  ) wywolania
) t order by p.dni;
