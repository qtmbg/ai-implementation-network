# AI Implementation Network site

Next.js 14 + Tailwind. Multi-page, Stripe checkout, Klaviyo newsletter capture,
Resend lead delivery, blog engine, sitemap/robots, video slots.

## Structure

```
content/site.ts        <- THE file you edit: name, email, Calendly, videos, offers, FAQ
content/programs.ts    <- the 3 deep-dive builds + industry ledger
content/posts.ts       <- blog posts (add an object, push, published)
content/video-scripts.md <- scripts for the 2 video slots
app/                   <- pages: / /programs /programs/[slug] /pricing /blog /blog/[slug]
                          /about /contact /success /privacy /terms + api routes
components/            <- Nav, Footer, forms, checkout button, video slot
.env.example           <- every key the machine needs
```

## Deploy (once, ~20 minutes)

1. **GitHub**: create a repo, push this folder.
   ```
   git init && git add -A && git commit -m "v2"
   git remote add origin git@github.com:YOU/REPO.git && git push -u origin main
   ```
2. **Vercel**: New Project -> import the repo. Framework auto-detects Next.js.
   Deploy once with no env vars; the site works, payments/forms show honest
   "not live yet" states.
3. **Stripe** (Dashboard -> Product catalog): create 3 products, one price each:
   - AI Opportunity Audit: $1,490 one-time
   - Team Enablement Day: $3,900 one-time
   - Implementation Sprint deposit: $2,500 one-time
   Copy the 3 `price_...` IDs.
4. **Vercel -> Settings -> Environment Variables**: paste everything from
   `.env.example` with real values. Redeploy.
5. **Test in Stripe test mode first**: use `sk_test_...` + test-mode price IDs,
   card 4242 4242 4242 4242. Then swap to live keys.
6. **Klaviyo**: create a list named "One System a Week", copy List ID
   (Lists & Segments -> the list -> Settings). API key: Settings -> API keys ->
   Private key with subscriptions write access.
7. **Resend**: add and verify your domain, create an API key. Set
   LEAD_FROM_EMAIL to something on the verified domain (e.g. leads@yourdomain.com).
8. **Calendly**: create a "Diagnosis call, 30 min" event, paste the link in
   `content/site.ts`.
9. **Domain**: Vercel -> Domains -> add yours. Update NEXT_PUBLIC_SITE_URL.

## Publishing a blog post

Open `content/posts.ts`, copy an existing post object, change `slug`, `title`,
`date`, `dek`, `blocks`. Push. The post page, blog index, homepage teaser, and
sitemap all update automatically.

## Adding the videos

Record using `content/video-scripts.md`. Upload to YouTube (unlisted) or Loom.
Paste the EMBED url (youtube.com/embed/VIDEO_ID) into `content/site.ts` ->
`video.heroVsl` / `video.aboutIntro`. Push.

## Changing prices

Change the amount in Stripe (create a new price on the product, archive the
old one, update the env var with the new price ID). Then update the display
label in `content/site.ts` so the page matches what Stripe charges.

## Local dev

```
npm install
cp .env.example .env.local   # fill what you have; everything degrades gracefully
npm run dev
```
