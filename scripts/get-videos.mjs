// Run on your own computer:  npm run videos
// Downloads free Pexels clips (Pexels license: free for commercial use, no attribution required).
// If a download is refused, open the page, click Download (HD 1080p) and save the file as the name shown.
import { createWriteStream, mkdirSync } from "node:fs";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";

const clips = [
  { id: 19150353, page: "https://www.pexels.com/video/pakistan-hunza-valley-19150353/", out: "public/videos/hero.mp4" },
  { id: 33036290, page: "https://www.pexels.com/video/aerial-view-of-autumnal-hunza-valley-and-karakoram-highway-33036290/", out: "public/videos/hunza-aerial.mp4" },
  { id: 6026127, page: "https://www.pexels.com/video/drone-footage-of-hikers-walking-on-mountain-peak-6026127/", out: "public/videos/hikers.mp4" },
];

mkdirSync("public/videos", { recursive: true });
for (const c of clips) {
  try {
    const res = await fetch(`https://www.pexels.com/download/video/${c.id}/`, { redirect: "follow", headers: { "user-agent": "Mozilla/5.0" } });
    if (!res.ok || !res.body) throw new Error("HTTP " + res.status);
    await pipeline(Readable.fromWeb(res.body), createWriteStream(c.out));
    console.log("saved", c.out);
  } catch (e) {
    console.log("FAILED", c.out, String(e), "\n  -> download manually from", c.page);
  }
}
