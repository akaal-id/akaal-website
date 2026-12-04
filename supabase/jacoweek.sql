-- Akaal x Jacoweek 2026 — Brand Check leads.
-- Run once in Supabase → SQL Editor for the AKAAL project (same project as newsroom.sql).
-- Safe to re-run.

create table if not exists public.jacoweek_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null check (char_length(full_name) between 2 and 80),
  job_role text not null check (job_role in ('owner', 'marketing', 'other')),
  brand text not null check (char_length(brand) between 2 and 80),
  category text not null,
  whatsapp text not null unique check (whatsapp ~ '^62[0-9]{8,13}$'),
  instagram text not null check (char_length(instagram) between 1 and 60),
  attendee_type text not null check (attendee_type in ('exhibitor', 'visitor')),
  booth text check (booth is null or char_length(booth) <= 40),
  services text[] not null default '{}',
  need text check (need is null or char_length(need) <= 300),
  email text check (email is null or char_length(email) <= 120),
  consent boolean not null default false,
  bonus_slot int unique check (bonus_slot between 1 and 10),
  discount_pct int not null default 20,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  ref text,
  status text not null default 'new'
    check (status in ('new', 'contacted', 'brand_check_sent', 'meeting', 'won', 'lost')),
  notes text
);

alter table public.jacoweek_leads enable row level security;

-- Visitors never read or write the table directly: only the two functions below.
drop policy if exists "jacoweek_admin_select" on public.jacoweek_leads;
create policy "jacoweek_admin_select"
  on public.jacoweek_leads for select
  to authenticated
  using (true);

drop policy if exists "jacoweek_admin_update" on public.jacoweek_leads;
create policy "jacoweek_admin_update"
  on public.jacoweek_leads for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "jacoweek_admin_delete" on public.jacoweek_leads;
create policy "jacoweek_admin_delete"
  on public.jacoweek_leads for delete
  to authenticated
  using (true);

-- Registers one lead and hands out bonus slots 1–10 without races.
-- Promo window (base 20% + bonus 10%) closes 20 Dec 2026 23:59 WIB; keep in sync
-- with PROMO_DEADLINE in content/jacoweek.ts.
create or replace function public.claim_jacoweek_lead(
  p_full_name text,
  p_job_role text,
  p_brand text,
  p_category text,
  p_whatsapp text,
  p_instagram text,
  p_attendee_type text,
  p_booth text,
  p_services text[],
  p_need text,
  p_email text,
  p_consent boolean,
  p_utm_source text,
  p_utm_medium text,
  p_utm_campaign text,
  p_ref text
)
returns table (out_status text, out_slot int, out_discount int, out_slots_left int)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_existing public.jacoweek_leads%rowtype;
  v_used int;
  v_slot int;
  v_discount int;
  v_promo boolean := now() < timestamptz '2026-12-21 00:00:00+07';
begin
  if coalesce(p_consent, false) is false then
    raise exception 'consent_required';
  end if;

  lock table public.jacoweek_leads in share row exclusive mode;

  select * into v_existing from public.jacoweek_leads l where l.whatsapp = p_whatsapp;
  select count(*) into v_used from public.jacoweek_leads l where l.bonus_slot is not null;

  if v_existing.id is not null then
    return query select 'exists'::text, v_existing.bonus_slot, v_existing.discount_pct, greatest(0, 10 - v_used);
    return;
  end if;

  if v_promo then
    if v_used < 10 then
      v_slot := v_used + 1;
      v_discount := 30;
      v_used := v_used + 1;
    else
      v_slot := null;
      v_discount := 20;
    end if;
  else
    v_slot := null;
    v_discount := 0;
  end if;

  insert into public.jacoweek_leads (
    full_name, job_role, brand, category, whatsapp, instagram, attendee_type, booth,
    services, need, email, consent, bonus_slot, discount_pct,
    utm_source, utm_medium, utm_campaign, ref
  ) values (
    p_full_name, p_job_role, p_brand, p_category, p_whatsapp, p_instagram, p_attendee_type,
    nullif(p_booth, ''), coalesce(p_services, '{}'), nullif(p_need, ''), nullif(p_email, ''),
    true, v_slot, v_discount,
    nullif(p_utm_source, ''), nullif(p_utm_medium, ''), nullif(p_utm_campaign, ''), nullif(p_ref, '')
  );

  return query select 'created'::text, v_slot, v_discount, greatest(0, 10 - v_used);
end;
$$;

create or replace function public.jacoweek_slots_left()
returns int
language sql
stable
security definer
set search_path = public
as $$
  select greatest(0, 10 - count(*)::int) from public.jacoweek_leads where bonus_slot is not null;
$$;

revoke all on function public.claim_jacoweek_lead(text, text, text, text, text, text, text, text, text[], text, text, boolean, text, text, text, text) from public;
grant execute on function public.claim_jacoweek_lead(text, text, text, text, text, text, text, text, text[], text, text, boolean, text, text, text, text) to anon, authenticated;

revoke all on function public.jacoweek_slots_left() from public;
grant execute on function public.jacoweek_slots_left() to anon, authenticated;
