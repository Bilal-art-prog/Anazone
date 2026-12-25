# Anazone Adventures website

Client: Anazone Adventures, a northern-Pakistan travel agency in Rawalpindi. Domain: anazonehub.com. English only.

## Stack
Next.js 14 (app router, server-rendered; static export was dropped), Tailwind 3, GSAP + ScrollTrigger, Lenis smooth scroll, Postgres on Supabase via `postgres` (postgres.js). SQLite was used until 2026-11-29.
Run: `npm install`, copy `.env.example` to `.env.local` and set `ADMIN_PASSWORD` + `ADMIN_SECRET`, then `npm run dev`. Build: `npm run build && npm start`.

## Backend (added)
- DB: `lib/db.ts` (schema, seed, async queries) on Supabase Postgres, `DATABASE_URL` = session pooler (5432). Schema is created on first query; one-time seeds tracked in `meta`. Old SQLite data copied once by `scripts/sqlite-to-postgres.mjs`. RLS is on for all tables (server connects as postgres; the public anon API sees nothing). Uploads still go to `data/uploads` on disk: move to Supabase Storage before deploying to a serverless host.
- Tables: trips, places, gallery, faqs, reviews (moderated: `approved`), inquiries (status new/contacted/confirmed/closed), videos (youtube/facebook/instagram/tiktok/mp4), settings (key/value; see `lib/site.ts`), meta (one-time migrations).
- API: `/api/inquiries` (POST public, GET admin), `/api/inquiries/[id]` (PATCH/DELETE admin), `/api/reviews` (+ `[id]`), `/api/trips` (+ `[id]` PATCH admin), `/api/admin/login|logout`, `/api/health`.
- Validation shared client/server in `lib/validate.ts`. Honeypot field `website` + in-memory rate limit on public POSTs.
- Admin: `/admin`, single password from env (`ADMIN_PASSWORD`), HMAC-signed httpOnly cookie (`lib/auth.ts`). Tabs: inquiries, trips & pricing, destinations, gallery, videos, reviews, FAQs, hero & brand, contact & social. Generic CRUD: schema `lib/adminSchema.ts`, server `lib/adminStore.ts`, API `/api/admin/items/[table]` (+ `[id]`, `reorder`), `/api/admin/settings`, uploads `/api/admin/upload` -> `data/uploads`, served by `/api/uploads/[name]`.
- Site settings: `getSettings()` in the root layout -> `setSite()` + `<SiteProvider>`; read anywhere with `site()`. `waLink()` uses the admin WhatsApp number.
- Forms save to the DB first, then offer WhatsApp with the same message (`components/InquiryForm.tsx`).
- Home: `app/page.tsx` (server, reads DB) renders `components/HomeClient.tsx`. Trip pages: `app/trips/[slug]`.
- Hero: `components/luxury/LuxuryHero.tsx` (content in `heroConfig.ts`, styles `luxury-hero.css`, data `lib/luxuryHero.ts`). Pinned on scroll; ANAZONE rises from behind `public/img/hunza-valley-foreground.webp` (sky cut out by `scripts/make-foreground.py`). Old `components/Hero.tsx` is unused.
- Back button: `components/BackButton.tsx` (router.back(), falls back to "/" when arriving from outside) on trip pages (SiteHeader), admin, 404.
- Nav emblem: `public/logo-emblem.png` (mountains/sun/balloon cut from logo.png, in a ring), spins via `brand.logo`/`logoSpinSeconds` in heroConfig.
- Destinations: `components/DestCard.tsx` (+ `.dest-*` styles in globals.css). Region pill from `placeRegion()`, link from `matchTrip()` in lib/data.ts; place images are the `img` column of the `places` table.
- Palette (single light theme, night mode removed 2026-11-24): sage `--bg #D6DEC6`, ink `#141915`, lime `--lime #D7F536`, headings Plus Jakarta Sans. Ratings shown in the hero come only from approved reviews.
- Home order: hero > destinations > signature trips > gallery > experience > how to book > group/private cards > reviews + video showcase > stories > FAQ > contact > footer. `[data-reveal]` sections fade in (IntersectionObserver in HomeClient).
- Hero word: rises behind the cutout, then `.lx-watermark-front` (copy above the cutout) fades in via `--lx-reveal` so the whole word is readable.
- Favicon: `app/favicon.ico`, `app/icon.png`, `app/apple-icon.png` (lime emblem on #141915).

## Decisions already made
- Booking is WhatsApp inquiry only: https://wa.me/923149335187 (no payments, no booking engine). Every "Get a quote" button opens WhatsApp with a ready message (`waLink()` in `lib/data.ts`). The floating WhatsApp button opens a small form that builds the message.
- Prices (changed 2026-11-24): group tours show public per-person prices (owner confirmed Anazone runs these 8 packages, schedules and prices). `price_pkr` NULL = "Price on request". Edit price/departs/pickup cities/highlights in /admin.
- Branding: logo with mountains, balloon, hiker and bus (`public/logo.png`). One light theme only.
- Pages/sections: hero (video + 3D scroll), places (pinned horizontal), stories (YouTube hover-play), gallery, signature trips, guest feedback, how to book, schools/colleges/universities group quotes, couples/private trips, FAQ, footer.
- Packages: `lib/packages.ts` (applied once via `meta` key `packages-v1`; 4 updated existing trips in place to keep slugs, 4 new). Fairy Meadows is now live. Tour cards: `components/TourCard.tsx` with the 3D `.btn-3d` "View All Details" button; detail page `app/trips/[slug]`. Summaries are written in our own words.
- Hotels: 3 per area for now. One admin user.
- Contact: 0314-9335187, anazoneadventures@gmail.com, Office No. 6, Al-Mustafa Plaza, Satellite Town, 6th Road, Rawalpindi, open 24 hours. Instagram/YouTube/TikTok/Facebook: @anazoneadventures.

## Next phase (design is approved)
1. DONE: DB, inquiries, reviews, trips (dates/description/publish) + admin. Still TODO: remaining packages (11 + Fairy Meadows draft), hotels (3 per area), offers, blog, admin editing of places/gallery/FAQ.
2. DONE: sample reviews removed; real reviews come in via the site form and are approved in /admin.
3. Real photos/videos from the client; check licences of the supplied photos. `public/img/mahodand.jpg` is low resolution (564 px), ask for the original.
4. Skardu hero video: `npm run videos` downloads free Pexels clips; hero video is `public/videos/hero.mp4`.
5. Starter blog and offers pages, SEO metadata, sitemap, analytics.

## Notes
- `lib/fx.ts` adds the pointer-driven 3D tilt to every `a/button` with `rounded-full`, `.btn3d` and `.tilt`. Styles are at the bottom of `app/globals.css`.
- `components/YouTubeLite.tsx`: hover plays a muted preview, click plays with sound. In preview builds it only shows the hover effect, because the artifact viewer blocks YouTube embeds.
- Guest/social videos live in the `videos` table (owner Facebook reel first); YouTube ones also feed the "Stories from the road" row. Facebook share links are resolved to /reel/<id> on save.
