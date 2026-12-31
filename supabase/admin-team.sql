-- Run once in the Supabase SQL editor (also appended to schema.sql for new projects).
-- Lets existing admins list, add and remove CMS admins from the Team tab.

create or replace function public.list_admins() returns table (user_id uuid, email text)
language sql stable security definer set search_path = public, auth as
$$ select a.user_id, u.email::text from public.admins a join auth.users u on u.id = a.user_id where public.is_admin() order by u.email $$;

create or replace function public.add_admin(p_email text) returns void
language plpgsql security definer set search_path = public, auth as
$$
declare uid uuid;
begin
  if not public.is_admin() then raise exception 'Not allowed'; end if;
  select id into uid from auth.users where lower(email) = lower(trim(p_email));
  if uid is null then raise exception 'No account with that email. Create it with a password first.'; end if;
  insert into public.admins (user_id) values (uid) on conflict do nothing;
end
$$;

create or replace function public.remove_admin(p_user_id uuid) returns void
language plpgsql security definer set search_path = public, auth as
$$
begin
  if not public.is_admin() then raise exception 'Not allowed'; end if;
  if p_user_id = auth.uid() then raise exception 'You cannot remove yourself.'; end if;
  delete from public.admins where user_id = p_user_id;
end
$$;

revoke all on function public.list_admins(), public.add_admin(text), public.remove_admin(uuid) from public, anon;
grant execute on function public.list_admins(), public.add_admin(text), public.remove_admin(uuid) to authenticated;
