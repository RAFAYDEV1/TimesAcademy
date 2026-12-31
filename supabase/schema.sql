-- Run once in Supabase Dashboard > SQL Editor.

create table public.site_content (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

create table public.enrollments (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 80),
  phone text not null check (char_length(phone) between 7 and 20),
  email text not null check (char_length(email) <= 120),
  course text not null check (char_length(course) <= 200),
  message text not null check (char_length(message) <= 600),
  status text not null default 'new' check (status in ('new','contacted','enrolled','closed')),
  created_at timestamptz not null default now()
);

create table public.admins (user_id uuid primary key references auth.users(id) on delete cascade);

create function public.is_admin() returns boolean
language sql stable security definer set search_path = public as
$$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;

alter table public.site_content enable row level security;
alter table public.enrollments enable row level security;
alter table public.admins enable row level security;

create policy "anyone reads content" on public.site_content for select using (true);
create policy "admin writes content" on public.site_content for all using (public.is_admin()) with check (public.is_admin());

create policy "anyone submits enquiry" on public.enrollments for insert to anon, authenticated with check (status = 'new');
create policy "admin manages enquiries" on public.enrollments for all using (public.is_admin()) with check (public.is_admin());

-- Public image bucket; only admins can upload/replace/delete.
insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict do nothing;
create policy "admin manages media" on storage.objects for all
  using (bucket_id = 'media' and public.is_admin()) with check (bucket_id = 'media' and public.is_admin());

-- After creating the admin user (Authentication > Users > Add user), make them an admin:
-- insert into public.admins (user_id) select id from auth.users where email = 'YOUR_ADMIN_EMAIL';

-- Newer Supabase projects do NOT auto-grant table access to the API roles. RLS policies above still decide who may do what.
grant select on public.site_content to anon, authenticated;
grant insert, update, delete on public.site_content to authenticated;
grant insert on public.enrollments to anon, authenticated;
grant select, update, delete on public.enrollments to authenticated;
grant execute on function public.is_admin() to anon, authenticated;

-- Spam guard: at most 20 enquiries per 10 minutes in total, even if someone calls the API directly.
create or replace function public.limit_enquiry_rate() returns trigger
language plpgsql security definer set search_path = public as
$$
begin
  if (select count(*) from public.enrollments where created_at > now() - interval '10 minutes') >= 20 then
    raise exception 'Too many enquiries right now, please try again later.';
  end if;
  return new;
end
$$;
drop trigger if exists enquiry_rate on public.enrollments;
create trigger enquiry_rate before insert on public.enrollments for each row execute function public.limit_enquiry_rate();
