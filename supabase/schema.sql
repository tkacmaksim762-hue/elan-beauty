-- ÉLAN BEAUTY — appointment book in Supabase.
-- How to use: Supabase dashboard → SQL Editor → New query → paste this whole file → Run.
-- Running it again is safe: existing appointments stay, missing parts are added and the functions are updated.
--
-- What it creates:
-- • table `bookings`: every appointment (who, which master, when, what). Visitors of the site can't read it.
-- • a rule that one master can't have two appointments at overlapping times (checked by the database itself,
--   so two people pressing «Записатися» at the same moment can't both get the same time).
-- • function `busy_times`: tells the site which times are taken (only master and time, no names or phones).
-- • function `create_booking`: the only way the site can add an appointment; it checks the data first
--   and gives the visit a short code (shown to the client as «ELAN-7K3M9Q»).
-- • functions `find_booking` / `cancel_booking`: a client finds and cancels her own visit with that code and
--   her phone number, no later than 3 hours before it starts.
-- • SMS to the client with the date, time and code, through TurboSMS (https://turbosms.ua), sent by the database
--   itself right after saving. It works once two secrets are stored in Supabase Vault (see the end of this file);
--   without them bookings are saved as usual, just without an SMS.

set search_path = public, extensions;

-- Needed for the "no overlapping appointments" rule (it compares the master and the time range together)
create extension if not exists btree_gist with schema extensions;
-- Lets the database send web requests (here: to the SMS service); they go out after the booking is saved
create extension if not exists pg_net;

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  specialist_id text not null,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  category text not null,
  procedure text not null,
  addons text[] not null default '{}',
  price integer not null default 0,
  client_name text not null,
  client_phone text not null,
  comment text not null default '',
  -- To cancel an appointment, change this to 'cancelled' in the Table Editor: the time becomes free again
  status text not null default 'confirmed' check (status in ('confirmed', 'cancelled')),
  constraint bookings_time_order check (ends_at > starts_at),
  constraint bookings_no_overlap exclude using gist (
    specialist_id with =,
    tstzrange(starts_at, ends_at) with &&
  ) where (status = 'confirmed')
);

-- Added later: the visit's code for the client, and when / how it was cancelled
alter table public.bookings add column if not exists code text;
alter table public.bookings add column if not exists cancelled_at timestamptz;
-- When the confirmation SMS was handed to TurboSMS, and the id of that web request (its answer is in net._http_response)
alter table public.bookings add column if not exists sms_sent_at timestamptz;
alter table public.bookings add column if not exists sms_request_id bigint;
create unique index if not exists bookings_code_idx on public.bookings (code);
create index if not exists bookings_starts_at_idx on public.bookings (starts_at);

-- Row Level Security on, and no policies: nobody can read or change the table through the API directly.
-- The site only talks to the functions below.
alter table public.bookings enable row level security;
revoke all on table public.bookings from anon, authenticated;

-- How many hours before the visit a client can still cancel it online (the site's texts say the same)
create or replace function public.cancel_notice() returns interval language sql immutable as $$ select interval '3 hours' $$;

-- «elan-7k3m 9q», «ELAN-7K3M9Q» or «7K3M9Q» → «7K3M9Q»
create or replace function public.normalize_booking_code(p_code text)
returns text
language sql
immutable
as $$
  select case
    when length(c) = 10 and left(c, 4) = 'ELAN' then substr(c, 5)
    else c
  end
  from (select regexp_replace(upper(coalesce(p_code, '')), '[^A-Z0-9]', '', 'g') as c) as cleaned;
$$;

-- The last 10 digits of a phone number, so «+380 67 123 45 67» and «067-123-45-67» match
create or replace function public.phone_digits(p_phone text)
returns text
language sql
immutable
as $$
  select right(regexp_replace(coalesce(p_phone, ''), '\D', '', 'g'), 10);
$$;

-- A Ukrainian phone number in the form TurboSMS expects (380XXXXXXXXX), or null for anything else
create or replace function public.sms_phone(p_phone text)
returns text
language sql
immutable
as $$
  select case
    when d ~ '^380\d{9}$' then d
    when d ~ '^0\d{9}$' then '38' || d
    else null
  end
  from (select regexp_replace(coalesce(p_phone, ''), '\D', '', 'g') as d) as digits;
$$;

-- Sends the confirmation SMS for one booking, if everything is in place. Returns true when the SMS was queued.
-- Never fails: a problem with the SMS must not cancel the booking itself.
-- Limits, so nobody can spend the studio's SMS balance by booking with other people's numbers:
--   one SMS per booking, at most 3 per phone number a day, at most 100 a day in total.
create or replace function public.queue_booking_sms(p_booking_id uuid)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  b public.bookings%rowtype;
  token text;
  sender text;
  phone text;
  local_start timestamp;
  message text;
  request_id bigint;
begin
  select decrypted_secret into token from vault.decrypted_secrets where name = 'turbosms_token';
  select decrypted_secret into sender from vault.decrypted_secrets where name = 'turbosms_sender';
  if token is null or sender is null then
    return false;
  end if;

  select * into b from public.bookings where id = p_booking_id;
  phone := public.sms_phone(b.client_phone);
  if b.id is null or phone is null or b.sms_sent_at is not null then
    return false;
  end if;
  if (select count(*) from public.bookings
      where sms_sent_at > now() - interval '1 day'
        and public.phone_digits(client_phone) = public.phone_digits(b.client_phone)) >= 3
    or (select count(*) from public.bookings where sms_sent_at > now() - interval '1 day') >= 100 then
    return false;
  end if;

  -- «ELAN: запис 11.12 о 14:00 підтверджено. Код скасування ELAN-7K3M9Q» — fits in one Cyrillic SMS (70 characters)
  local_start := b.starts_at at time zone 'Europe/Kyiv';
  message := format(
    'ELAN: запис %s о %s підтверджено. Код скасування ELAN-%s',
    to_char(local_start, 'DD.MM'), to_char(local_start, 'HH24:MI'), b.code
  );

  select net.http_post(
    url := 'https://api.turbosms.ua/message/send.json',
    headers := jsonb_build_object('Content-Type', 'application/json', 'Authorization', 'Bearer ' || token),
    body := jsonb_build_object(
      'recipients', jsonb_build_array(phone),
      'sms', jsonb_build_object('sender', sender, 'text', message)
    ),
    timeout_milliseconds := 20000
  ) into request_id;

  update public.bookings set sms_sent_at = now(), sms_request_id = request_id where id = p_booking_id;
  return true;
exception
  when others then
    return false;
end;
$$;

-- Taken times between two moments (at most a month), for the «Дата і час» step
create or replace function public.busy_times(from_time timestamptz, to_time timestamptz)
returns table (specialist_id text, starts_at timestamptz, ends_at timestamptz)
language sql
stable
security definer
set search_path = public
as $$
  select b.specialist_id, b.starts_at, b.ends_at
  from public.bookings b
  where b.status = 'confirmed'
    and b.starts_at < to_time
    and b.ends_at > from_time
    and to_time - from_time <= interval '31 days'
  order by b.starts_at;
$$;

-- Adds one appointment and returns { id, code, sms } (sms: true when the confirmation SMS was sent). Errors the site understands:
--   slot_taken (HTTP 409) — this master already has an appointment at that time
--   invalid_time / outside_hours / invalid_details (HTTP 400) — the request doesn't make sense
-- (The first version returned only the id; a function's result type can't be changed in place, so it is replaced.)
drop function if exists public.create_booking(text, timestamptz, integer, text, text, text[], integer, text, text, text);
create function public.create_booking(
  p_specialist_id text,
  p_starts_at timestamptz,
  p_duration integer,
  p_category text,
  p_procedure text,
  p_addons text[],
  p_price integer,
  p_client_name text,
  p_client_phone text,
  p_comment text default ''
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  local_start timestamp := p_starts_at at time zone 'Europe/Kyiv';
  weekday integer := extract(dow from local_start);
  start_minute integer := extract(hour from local_start) * 60 + extract(minute from local_start);
  -- Opening hours, the same as in src/data/booking.js: Mon–Fri 9–21, Sat–Sun 10–19
  open_minute integer := case when weekday in (0, 6) then 10 * 60 else 9 * 60 end;
  close_minute integer := case when weekday in (0, 6) then 19 * 60 else 21 * 60 end;
  -- No 0/O and 1/I, so the code is easy to read and type
  alphabet constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  new_code text;
  new_id uuid;
  sms_queued boolean;
begin
  if p_starts_at < now() + interval '30 minutes' or p_starts_at > now() + interval '31 days' then
    raise exception 'invalid_time';
  end if;
  if p_duration is null or p_duration < 15 or p_duration > 480 then
    raise exception 'invalid_time';
  end if;
  if start_minute < open_minute or start_minute + p_duration > close_minute then
    raise exception 'outside_hours';
  end if;
  if length(trim(coalesce(p_client_name, ''))) not between 2 and 100
    or length(regexp_replace(coalesce(p_client_phone, ''), '\D', '', 'g')) not between 10 and 15
    or length(coalesce(p_comment, '')) > 1000
    or length(coalesce(p_specialist_id, '')) not between 1 and 50
    or length(coalesce(p_procedure, '')) not between 1 and 200
    or coalesce(array_length(p_addons, 1), 0) > 10
    or p_price is null or p_price < 0 or p_price > 100000 then
    raise exception 'invalid_details';
  end if;

  -- A random 6-character code that no other visit has
  loop
    new_code := '';
    for i in 1..6 loop
      new_code := new_code || substr(alphabet, 1 + floor(random() * length(alphabet))::integer, 1);
    end loop;
    exit when not exists (select 1 from public.bookings where code = new_code);
  end loop;

  insert into public.bookings (
    specialist_id, starts_at, ends_at, category, procedure, addons, price, client_name, client_phone, comment, code
  ) values (
    p_specialist_id, p_starts_at, p_starts_at + make_interval(mins => p_duration), p_category, p_procedure,
    coalesce(p_addons, '{}'), p_price, trim(p_client_name), trim(p_client_phone), trim(coalesce(p_comment, '')),
    new_code
  )
  returning id into new_id;

  sms_queued := public.queue_booking_sms(new_id);
  return jsonb_build_object('id', new_id, 'code', new_code, 'sms', sms_queued);
exception
  when exclusion_violation then
    -- PT409 makes the API answer with HTTP 409 Conflict
    raise exception 'slot_taken' using errcode = 'PT409';
end;
$$;

-- The client's own visit, found by its code and her phone number (both must match; nothing is found otherwise).
-- Returns no names or phones, only what she booked, plus whether it can still be cancelled online.
create or replace function public.find_booking(p_code text, p_phone text)
returns table (
  code text,
  specialist_id text,
  starts_at timestamptz,
  ends_at timestamptz,
  category text,
  procedure text,
  addons text[],
  price integer,
  status text,
  can_cancel boolean
)
language sql
stable
security definer
set search_path = public
as $$
  select b.code, b.specialist_id, b.starts_at, b.ends_at, b.category, b.procedure, b.addons, b.price, b.status,
    b.status = 'confirmed' and b.starts_at > now() + public.cancel_notice()
  from public.bookings b
  where b.code = public.normalize_booking_code(p_code)
    and length(public.phone_digits(p_phone)) = 10
    and public.phone_digits(b.client_phone) = public.phone_digits(p_phone)
  limit 1;
$$;

-- Cancels the client's own visit. Errors the site understands:
--   not_found (HTTP 404) — no visit with this code and phone
--   too_late (HTTP 400) — less than 3 hours before the visit (or it has already passed)
-- Cancelling a visit that is already cancelled simply succeeds again.
create or replace function public.cancel_booking(p_code text, p_phone text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  found_booking public.bookings%rowtype;
begin
  select * into found_booking
  from public.bookings b
  where b.code = public.normalize_booking_code(p_code)
    and length(public.phone_digits(p_phone)) = 10
    and public.phone_digits(b.client_phone) = public.phone_digits(p_phone)
  for update;

  if not found then
    raise exception 'not_found' using errcode = 'PT404';
  end if;
  if found_booking.status = 'cancelled' then
    return jsonb_build_object('code', found_booking.code, 'status', 'cancelled');
  end if;
  if found_booking.starts_at <= now() + public.cancel_notice() then
    raise exception 'too_late';
  end if;

  update public.bookings set status = 'cancelled', cancelled_at = now() where id = found_booking.id;
  return jsonb_build_object('code', found_booking.code, 'status', 'cancelled');
end;
$$;

-- Only these four functions are open to the site (the small helpers above are used inside them)
revoke execute on function public.busy_times(timestamptz, timestamptz) from public;
revoke execute on function public.create_booking(text, timestamptz, integer, text, text, text[], integer, text, text, text) from public;
revoke execute on function public.find_booking(text, text) from public;
revoke execute on function public.cancel_booking(text, text) from public;
revoke execute on function public.cancel_notice() from public, anon, authenticated;
revoke execute on function public.normalize_booking_code(text) from public, anon, authenticated;
revoke execute on function public.phone_digits(text) from public, anon, authenticated;
revoke execute on function public.sms_phone(text) from public, anon, authenticated;
revoke execute on function public.queue_booking_sms(uuid) from public, anon, authenticated;
grant execute on function public.busy_times(timestamptz, timestamptz) to anon, authenticated;
grant execute on function public.create_booking(text, timestamptz, integer, text, text, text[], integer, text, text, text) to anon, authenticated;
grant execute on function public.find_booking(text, text) to anon, authenticated;
grant execute on function public.cancel_booking(text, text) to anon, authenticated;

-- ─────────────────────────────────────────────────────────────────────────────
-- SMS SETUP (once). Run these two lines separately in the SQL Editor, with your own values instead of the <…>:
--
--   select vault.create_secret('<TurboSMS API token>', 'turbosms_token');
--   select vault.create_secret('<sender name from your TurboSMS account>', 'turbosms_sender');
--
-- To change a value later: Supabase dashboard → Project Settings → Vault (or delete the secret and create it again).
-- To see what TurboSMS answered for the latest SMS:
--   select b.code, b.sms_sent_at, r.status_code, r.content
--   from public.bookings b left join net._http_response r on r.id = b.sms_request_id
--   order by b.created_at desc limit 5;
