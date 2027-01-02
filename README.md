# myjobsconnect

A free job board for every industry in Nigeria. Built with Next.js 16 and Supabase.

What it does:
- Job seekers search and filter jobs by keyword, location, industry, job type and experience, and apply with a CV (PDF or Word, up to 5 MB). No account needed to apply.
- Employers sign in with an email link or code (no password), post jobs for free, and see applicants and download CVs under **My jobs**. Jobs stay live for 30 days and can be closed or re-opened.
- Spam guards: employers must verify their email, there is a limit of 10 posts per employer per day, and the apply form has a bot trap. Moderators can hide a job by setting its `status` to `hidden` in Supabase.

## Set up

1. **Supabase** (free tier): create a project, choosing a region close to Nigeria (for example, EU West).
   - Open SQL Editor, paste the contents of `supabase/migrations/0001_init.sql`, and run it.
   - Go to Authentication > Email Templates > Magic Link and add the code to the email so people can type it if the link opens in another browser: `Your code is {{ .Token }}`.
   - Go to Authentication > URL Configuration and set the Site URL to the live address. Add `https://YOUR-DOMAIN/auth/confirm` to the Redirect URLs.
   - Before launch, add a custom SMTP sender under Authentication > SMTP (for example, Resend). Supabase's built-in email only sends a few messages an hour.
2. **Vercel** (free tier): import this GitHub repo and add the variables from `.env.example`.
3. **Domain**: add it in Vercel under Settings > Domains, then point the DNS records at Vercel.

## Develop

```
cp .env.example .env.local   # fill in your Supabase values
npm install
npm run dev
```

## Live setup

- Site: https://myjobsconnect.co (www redirects to it; also https://myjobsconnect.vercel.app). Vercel project `myjobsconnect`, functions in London `lhr1`)
- Database: Supabase project `myjobsconnect` (`rdmcgjsyjlagpnappcwz`, region eu-west-2). Migration `0001_init.sql` is applied.

## Cloudflare

The site can also run on Cloudflare Workers. Setup and switch-over steps: [docs/cloudflare.md](docs/cloudflare.md).

## Saved and live pages

- `src/app/(saved)`: pages that are the same for everyone (job pages, articles, scholarships, past questions, information pages). Vercel saves one copy and reuses it, which keeps usage low. Don't read cookies, headers or the signed-in user on the server here; `next build` should list these pages with ○ or ●, not ƒ. The browser fills in the visitor's language and sign-in button (`src/components/SavedChrome.tsx`). Publishing or editing a post in Admin refreshes them straight away. So does posting, editing, closing or deleting a job on the site; a job changed directly in Supabase can take up to a day to update on its page.
- `src/app/(live)`: pages built for each visit (home, job lists, sign-in, dashboard, admin).
- A new top-level saved page also goes in the list in `src/proxy.ts`, so it skips the login check.

## Admin and email

- Run `supabase/migrations/0002_admin.sql` once, then add yourself: `insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';`
- Admins see an **Admin** link: all jobs (add, edit, close, hide, delete, see applicants and CVs) and accounts (ban, unban, make admin, delete).
- `RESEND_API_KEY` is set in Vercel (production), so the site emails employers each application (CV attached) and confirm to the applicant.

## Help chat

- A "Help" button on every page opens an AI assistant (`/api/support`) that answers questions about using the site. It runs through Vercel AI Gateway (free tier, signed in automatically on Vercel), using `SUPPORT_MODEL` (default `google/gemini-2.5-flash-lite`, fallback `openai/gpt-4.1-nano`, both free tier).
- Support contact (phone, WhatsApp, email) is set in `src/lib/support.ts` and shown on the Terms page.
- Limits: 30 messages per visitor per day, last 10 messages of context, short replies.

## Google for Jobs

Every open job page carries schema.org `JobPosting` data (`src/lib/jobPosting.ts`), so Google can show it in its jobs box. `/sitemap.xml` lists all live jobs and `/robots.txt` points to it. Closed jobs drop the data and are marked noindex. To speed things up, add the site in Google Search Console and submit `https://myjobsconnect.co/sitemap.xml`.

## Partner jobs (Jooble and Careerjet)

The home page shows "More jobs from across the web" under your own listings, matched to the visitor's search. Each source is switched on by an environment variable in Vercel:

- `JOOBLE_API_KEY`: request a key at https://ng.jooble.org/api/about. The free plan allows 100 calls a day, so results are cached for 6 hours per search.
- `CAREERJET_API_KEY`: create a publisher account at https://www.careerjet.com.ng/partners/ and copy the API key. Searches use the `en_NG` locale.

With neither key set, the section is hidden. Partner jobs open on the partner's site in a new tab.

## Resources menu, blog and past questions

The "Resources" button at the top right links to CV writing (`/cv-writing`), graduate trainee and civil service past questions (`/past-questions/...`) and the blog (`/blog`). Posts for all three sections are written in Admin → Blog & past questions and stored in the `posts` table (`supabase/migrations/0004_posts.sql`). Each post gets its own page at `/blog/<slug>` with search-engine metadata and is listed in the sitemap.
