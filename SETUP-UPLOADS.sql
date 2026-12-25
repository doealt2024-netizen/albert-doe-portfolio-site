insert into storage.buckets (id, name, public) values ('portfolio', 'portfolio', true);

create table public.uploads (
  id bigint generated always as identity primary key,
  title text not null, kind text not null, path text not null,
  created_at timestamptz not null default now()
);
alter table public.uploads enable row level security;
grant select on public.uploads to anon, authenticated;
grant insert, delete on public.uploads to authenticated;

create policy "everyone reads" on public.uploads for select using (true);
create policy "owner writes" on public.uploads for all to authenticated
  using ((auth.jwt() ->> 'email') = 'doealbertdt@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'doealbertdt@gmail.com');
create policy "owner files" on storage.objects for all to authenticated
  using (bucket_id = 'portfolio' and (auth.jwt() ->> 'email') = 'doealbertdt@gmail.com')
  with check (bucket_id = 'portfolio' and (auth.jwt() ->> 'email') = 'doealbertdt@gmail.com');
