# Anazone Adventures: live prototype (design E, scroll 3D hero)

Run on your computer (Node 18+):

    npm install
    npm run videos      # downloads free Pexels clips into public/videos (see below if it fails)
    npm run dev         # open http://localhost:3000

## Hero video
The hero plays `public/videos/hero.mp4`. Without it, an animated mountain scene shows instead.
If `npm run videos` is refused, download manually (Pexels, free for commercial use) and save as:
- public/videos/hero.mp4  <- https://www.pexels.com/video/pakistan-hunza-valley-19150353/
- public/videos/hunza-aerial.mp4 <- https://www.pexels.com/video/aerial-view-of-autumnal-hunza-valley-and-karakoram-highway-33036290/
- public/videos/hikers.mp4 <- https://www.pexels.com/video/drone-footage-of-hikers-walking-on-mountain-peak-6026127/
Tip: compress to about 6-10 MB (1080p, H.264, no audio) so it loads fast on mobile data. Later replace with Anazone's own footage.

## Where things are
- components/Hero.tsx : scroll-driven hero (GSAP ScrollTrigger), day/night, video
- app/page.tsx : sections, pinned horizontal destinations, 3D card reveals, Lenis smooth scroll
- lib/data.ts : trips, places, steps (will move to the database + admin panel)


See CLAUDE.md for project context and the next steps (database and admin panel).
