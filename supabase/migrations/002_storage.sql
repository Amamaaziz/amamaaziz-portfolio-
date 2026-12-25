-- Public buckets (images served to visitors)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('avatars',        'avatars',        true, 2097152,  array['image/jpeg','image/png','image/webp']),
  ('project-images', 'project-images', true, 5242880,  array['image/jpeg','image/png','image/webp']),
  ('certificates',   'certificates',   true, 5242880,  array['image/jpeg','image/png','image/webp']),
  ('site-assets',    'site-assets',    true, 1048576,  array['image/jpeg','image/png','image/webp','image/svg+xml','image/x-icon']),
  ('resumes',        'resumes',        true, 5242880,  array['application/pdf'])
on conflict (id) do nothing;

-- Anyone can read files in these buckets
create policy "public read portfolio files" on storage.objects
  for select using (
    bucket_id in ('avatars','project-images','certificates','site-assets','resumes')
  );

-- Only admins can upload, replace, or delete
create policy "admin insert portfolio files" on storage.objects
  for insert with check (
    bucket_id in ('avatars','project-images','certificates','site-assets','resumes')
    and public.is_admin()
  );
create policy "admin update portfolio files" on storage.objects
  for update using (
    bucket_id in ('avatars','project-images','certificates','site-assets','resumes')
    and public.is_admin()
  );
create policy "admin delete portfolio files" on storage.objects
  for delete using (
    bucket_id in ('avatars','project-images','certificates','site-assets','resumes')
    and public.is_admin()
  );