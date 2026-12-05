-- Applications: the optional note is now a cover letter, so allow up to 5,000 characters.
alter table public.applications drop constraint if exists applications_note_check;
alter table public.applications add constraint applications_note_check check (note is null or char_length(note) <= 5000);
