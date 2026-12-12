-- Allow scholarship posts alongside the blog and past questions.
alter table public.posts drop constraint if exists posts_category_check;
alter table public.posts add constraint posts_category_check
  check (category in ('blog', 'graduate-trainee', 'civil-service', 'scholarship'));
