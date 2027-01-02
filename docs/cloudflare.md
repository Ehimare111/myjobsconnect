# Running the site on Cloudflare

The same code runs on Vercel (`next build`) and on Cloudflare Workers (`npm run build:vinext`, using [vinext](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/), Cloudflare's recommended way to run Next.js). Until the domain is switched, Vercel serves the live site.

- `vite.config.ts`: the Cloudflare build and the public Supabase and site addresses.
- `cloudflare.config.ts`: the Worker. It runs next to the database in London. Saved pages are kept in Cloudflare's cache and saved data in KV, both free.
- `cloudflare.worker.ts` and `src/lib/sharedPages.ts`: signed-out visitors share one copy of the home page, searches and job lists for 5 minutes.
- `src/lib/host.ts`: the differences between the two hosts.

## The free plan

It allows 10 ms of processing per request and 100,000 requests a day. Building a page takes more than 10 ms, and Cloudflare only forgives that now and then, so shared and saved copies carry most visits. Pages built for one person (sign-in, My jobs, posting, Admin), a first visit to a page with no copy yet, and reading a CV for the AI cover letter can fail with "Worker exceeded resource limits" (error 1102). Look for `exceededCpu` in the Worker's Metrics. Workers Paid ($5 a month) removes this limit: upgrade, then deploy again.

`CAREERJET_API_KEY` is left out on purpose: Careerjet wants each visitor's own details, which shared copies can't give.

## 1. Put a test copy on Cloudflare

1. Workers & Pages > Create application > GitHub > `myjobsconnect`. Name: `myjobsconnect`. Production branch: `main`. Build command: none. Deploy command: `npm run deploy` (it builds too). Turn off builds for other branches.
2. Worker > Settings > Variables and Secrets. Add each as type **Secret**, which later deploys keep:
   `RESEND_API_KEY`, `GOOGLE_INDEXING_KEY`, `GA_MEASUREMENT_ID`, `JSEARCH_API_KEY`, `JOOBLE_API_KEY`, and `AI_GATEWAY_API_KEY` (new, from Vercel > AI Gateway; the help chat and other AI features sign in with it).
3. Check the `workers.dev` copy. **It uses the live database and sends real emails.** Check: pages, job search, applying with a CV, publishing a post and closing a job (the public page must change at once), the help chat, filling a job from a link, sign-in. Sign in with the emailed code, because the emailed link opens the live site.

## 2. Switch the domain

Do this while the Vercel account is active: the domain was bought through Vercel and its DNS is there.

1. Add `myjobsconnect.co` to Cloudflare (Free plan) and copy these DNS records from Vercel, all "DNS only". Without them, emails stop:
   - TXT `@` (Google Search Console), TXT `_dmarc`, TXT `resend._domainkey`
   - CNAME `send`, CNAME `rsend`
2. Until the Worker takes over, point `@` and `www` at Vercel as well (A `@` 76.76.21.21, CNAME `www` cname.vercel-dns.com, DNS only), so nobody sees an error during the change.
3. In Vercel > Domains, change the nameservers to the two Cloudflare gives. Wait until Cloudflare says the domain is active.
4. Delete the `@` and `www` records from step 2, and add `domains: ["myjobsconnect.co", "www.myjobsconnect.co"]` to the Worker in `cloudflare.config.ts`. The site redirects www to the main address.
5. Add the secret `LIVE_SITE` = `1`, so search engines are told about new and closed jobs.
6. Turn on Cloudflare Web Analytics if wanted. Vercel Analytics stops counting after the switch; Google Analytics carries on.

**To go back:** set the nameservers in Vercel to `ns1.vercel-dns.com` and `ns2.vercel-dns.com`. Keep the Vercel project until the new setup has run well for a couple of weeks. The domain registration stays at Vercel until it is transferred, and auto-renew is off there (expires December 2027).
