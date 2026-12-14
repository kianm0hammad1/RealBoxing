# ASSETS GUIDE — REAL BOXING

*Generated from `js/config.js` (56 slots). Re-run `node tools/make-assets-guide.js` after changing the asset registry.*

## How it works

1. Export the photograph or video using the exact **filename** below.
2. Put photographs in `/images` and videos in `/videos`.
3. Reload the site. The real file replaces its placeholder automatically — no code changes.

- Layouts are fixed to the **aspect ratio** shown. Photos with a different ratio are cropped to fill (`object-fit: cover`), so keep the subject away from the edges.
- Recommended sizes are minimums; export photos as JPG (quality 80–85) and keep each under ~400 KB where possible. Hero video under ~8 MB.
- **Essential** = the page looks unfinished without it. **Optional** = the layout works without it, but the real asset improves the page.
- Only use photographs and footage that REAL BOXING owns or has written permission to publish. Client, fighter and testimonial media require the person's approval.
- No stock, AI-generated or internet images are used anywhere on this site.
- For many files, you can switch `site.assetMode` to `'manifest'` in `js/config.js` and list live keys in `liveAssets` to avoid the browser looking for missing files.

**Totals:** 56 slots — 24 essential, 32 optional; 13 videos.

## Home

| Filename | Section | Required content | Orientation | Ratio | Recommended size | Duration | Priority |
|---|---|---|---|---|---|---|---|
| `videos/real-boxing-training.mp4` | Hero | Cinematic landscape video of REAL BOXING training — Waleed with a fighter, padwork, heavy bag, gym atmosphere. | Landscape | 16:9 | 1920×1080px (MP4 / H.264, under 8 MB, no audio needed) | 10–20 seconds (loops) | **Essential** |
| `images/real-boxing-hero.jpg` | Hero (photo instead of video) | Cinematic hero photograph of training — only used if there is no hero video. | Landscape | 16:9 | 2400×1350px | — | Optional |
| `images/waleed-intro.jpg` | Introduction | Photograph of Waleed in the gym, portrait or three-quarter angle. | Portrait | 4:5 | 1200×1500px | — | **Essential** |
| `images/waleed-portrait.jpg` | Meet the coach | Large professional portrait of Waleed — confident, authentic, dark cinematic light. | Portrait | 4:5 | 1600×2000px | — | **Essential** |
| `images/boxing-gallery-01.jpg` | Gallery — item 01 | Landscape training photo. | Landscape | 3:2 | 1800×1200px | — | Optional |
| `images/boxing-gallery-02.jpg` | Gallery — item 02 | Portrait training photo. | Portrait | 4:5 | 1200×1500px | — | Optional |
| `videos/boxing-gallery-video-01.mp4` | Gallery — item 03 | Short training clip. | Landscape | 16:9 | 1280×720px (MP4 / H.264) | 5–15 seconds | Optional |
| `images/boxing-gallery-04.jpg` | Gallery — item 04 | Landscape training photo. | Landscape | 3:2 | 1800×1200px | — | Optional |
| `images/boxing-gallery-05.jpg` | Gallery — item 05 | Portrait training photo. | Portrait | 4:5 | 1200×1500px | — | Optional |
| `images/boxing-gallery-06.jpg` | Gallery — item 06 | Landscape training photo. | Landscape | 3:2 | 1800×1200px | — | Optional |
| `images/boxing-gallery-07.jpg` | Gallery — item 07 | Portrait training photo. | Portrait | 4:5 | 1200×1500px | — | Optional |
| `videos/boxing-gallery-video-02.mp4` | Gallery — item 08 | Short training clip. | Landscape | 16:9 | 1280×720px (MP4 / H.264) | 5–15 seconds | Optional |
| `images/boxing-gallery-09.jpg` | Gallery — item 09 | Landscape training photo. | Landscape | 3:2 | 1800×1200px | — | Optional |

## Home + Our Fighters

| Filename | Section | Required content | Orientation | Ratio | Recommended size | Duration | Priority |
|---|---|---|---|---|---|---|---|
| `images/fighter-01.jpg` | Fighter 01 — card portrait | Fighter portrait or action photo. | Portrait | 4:5 | 1200×1500px | — | **Essential** |
| `images/fighter-02.jpg` | Fighter 02 — card portrait | Fighter portrait or action photo. | Portrait | 4:5 | 1200×1500px | — | **Essential** |
| `images/fighter-03.jpg` | Fighter 03 — card portrait | Fighter portrait or action photo. | Portrait | 4:5 | 1200×1500px | — | **Essential** |

## Home + Coaching & Pricing

| Filename | Section | Required content | Orientation | Ratio | Recommended size | Duration | Priority |
|---|---|---|---|---|---|---|---|
| `images/service-private.jpg` | Service — private | Waleed doing padwork with a client. | Landscape | 3:2 | 1600×1067px | — | **Essential** |
| `images/service-group.jpg` | Service — group | A group boxing session. | Landscape | 3:2 | 1600×1067px | — | **Essential** |
| `images/service-competitive.jpg` | Service — competitive | Waleed coaching a competitive fighter. | Landscape | 3:2 | 1600×1067px | — | **Essential** |
| `images/service-programmes.jpg` | Service — programmes | Coach and client working together on technique. | Landscape | 3:2 | 1600×1067px | — | **Essential** |

## Home + Our Clients

| Filename | Section | Required content | Orientation | Ratio | Recommended size | Duration | Priority |
|---|---|---|---|---|---|---|---|
| `images/client-01.jpg` | Testimonial 1 — client photo | Client photo — only with the client’s permission. | Square | 1:1 | 600×600px | — | Optional |
| `images/client-02.jpg` | Testimonial 2 — client photo | Client photo — only with the client’s permission. | Square | 1:1 | 600×600px | — | Optional |
| `images/client-03.jpg` | Testimonial 3 — client photo | Client photo — only with the client’s permission. | Square | 1:1 | 600×600px | — | Optional |

## About Waleed

| Filename | Section | Required content | Orientation | Ratio | Recommended size | Duration | Priority |
|---|---|---|---|---|---|---|---|
| `images/waleed-hero.jpg` | Hero | Full-width photo of Waleed in the gym, dark cinematic light. | Landscape (wide) | 21:9 | 2560×1100px | — | **Essential** |
| `images/waleed-pads.jpg` | Coaching photo 1 | Waleed holding pads for a boxer. | Landscape | 3:2 | 1800×1200px | — | **Essential** |
| `images/waleed-coaching.jpg` | Coaching photo 2 | Waleed coaching a fighter. | Landscape | 3:2 | 1800×1200px | — | **Essential** |
| `images/waleed-demonstrating.jpg` | Coaching photo 3 | Waleed demonstrating technique. | Portrait | 4:5 | 1200×1500px | — | **Essential** |
| `images/waleed-with-fighters.jpg` | Coaching photo 4 | Waleed with his competitive fighters. | Portrait | 4:5 | 1200×1500px | — | Optional |
| `images/waleed-gym.jpg` | Coaching photo 5 | Waleed inside the gym. | Portrait | 4:5 | 1200×1500px | — | Optional |

## Our Fighters

| Filename | Section | Required content | Orientation | Ratio | Recommended size | Duration | Priority |
|---|---|---|---|---|---|---|---|
| `images/fighters-group.jpg` | Hero | Group photo of the competitive fighters in the gym or at an event. | Landscape (wide) | 21:9 | 2560×1100px | — | **Essential** |
| `videos/fighter-footage-training.mp4` | Footage — training | Training footage. | Landscape | 16:9 | 1920×1080px (MP4 / H.264) | 15–60 seconds | **Essential** |
| `videos/fighter-footage-padwork.mp4` | Footage — padwork | Padwork footage. | Landscape | 16:9 | 1920×1080px (MP4 / H.264) | 15–60 seconds | **Essential** |
| `videos/fighter-footage-highlights.mp4` | Footage — highlights | Fight highlights (with the fighter’s permission). | Landscape | 16:9 | 1920×1080px (MP4 / H.264) | 15–60 seconds | Optional |
| `videos/fighter-footage-preparation.mp4` | Footage — preparation | Competition preparation footage. | Landscape | 16:9 | 1920×1080px (MP4 / H.264) | 15–60 seconds | Optional |
| `videos/fighter-footage-behind-the-scenes.mp4` | Footage — behind-the-scenes | Behind-the-scenes gym footage. | Landscape | 16:9 | 1920×1080px (MP4 / H.264) | 15–60 seconds | Optional |

## Fighter profile page

| Filename | Section | Required content | Orientation | Ratio | Recommended size | Duration | Priority |
|---|---|---|---|---|---|---|---|
| `images/fighter-01-hero.jpg` | Fighter 01 — hero | Wide hero photo of the fighter with room around the subject. | Landscape (wide) | 21:9 | 2560×1100px | — | **Essential** |
| `images/fighter-01-training-01.jpg` | Fighter 01 — training photo 1 | Training photo — padwork, bag work or gym atmosphere. | Landscape | 3:2 | 1600×1067px | — | Optional |
| `images/fighter-01-training-02.jpg` | Fighter 01 — training photo 2 | Training photo — padwork, bag work or gym atmosphere. | Landscape | 3:2 | 1600×1067px | — | Optional |
| `images/fighter-01-training-03.jpg` | Fighter 01 — training photo 3 | Training photo — padwork, bag work or gym atmosphere. | Landscape | 3:2 | 1600×1067px | — | Optional |
| `videos/fighter-01-video.mp4` | Fighter 01 — video | Training or fight-highlight video. | Landscape | 16:9 | 1920×1080px (MP4 / H.264) | 15–60 seconds | Optional |
| `images/fighter-02-hero.jpg` | Fighter 02 — hero | Wide hero photo of the fighter with room around the subject. | Landscape (wide) | 21:9 | 2560×1100px | — | **Essential** |
| `images/fighter-02-training-01.jpg` | Fighter 02 — training photo 1 | Training photo — padwork, bag work or gym atmosphere. | Landscape | 3:2 | 1600×1067px | — | Optional |
| `images/fighter-02-training-02.jpg` | Fighter 02 — training photo 2 | Training photo — padwork, bag work or gym atmosphere. | Landscape | 3:2 | 1600×1067px | — | Optional |
| `images/fighter-02-training-03.jpg` | Fighter 02 — training photo 3 | Training photo — padwork, bag work or gym atmosphere. | Landscape | 3:2 | 1600×1067px | — | Optional |
| `videos/fighter-02-video.mp4` | Fighter 02 — video | Training or fight-highlight video. | Landscape | 16:9 | 1920×1080px (MP4 / H.264) | 15–60 seconds | Optional |
| `images/fighter-03-hero.jpg` | Fighter 03 — hero | Wide hero photo of the fighter with room around the subject. | Landscape (wide) | 21:9 | 2560×1100px | — | **Essential** |
| `images/fighter-03-training-01.jpg` | Fighter 03 — training photo 1 | Training photo — padwork, bag work or gym atmosphere. | Landscape | 3:2 | 1600×1067px | — | Optional |
| `images/fighter-03-training-02.jpg` | Fighter 03 — training photo 2 | Training photo — padwork, bag work or gym atmosphere. | Landscape | 3:2 | 1600×1067px | — | Optional |
| `images/fighter-03-training-03.jpg` | Fighter 03 — training photo 3 | Training photo — padwork, bag work or gym atmosphere. | Landscape | 3:2 | 1600×1067px | — | Optional |
| `videos/fighter-03-video.mp4` | Fighter 03 — video | Training or fight-highlight video. | Landscape | 16:9 | 1920×1080px (MP4 / H.264) | 15–60 seconds | Optional |

## Our Clients

| Filename | Section | Required content | Orientation | Ratio | Recommended size | Duration | Priority |
|---|---|---|---|---|---|---|---|
| `images/clients-group.jpg` | Hero | Group photo of REAL BOXING clients training together. | Landscape (wide) | 21:9 | 2560×1100px | — | **Essential** |
| `images/client-training-01.jpg` | Client story 1 | Approved photo of the client in a real training session. | Portrait | 4:5 | 1200×1500px | — | **Essential** |
| `images/client-training-02.jpg` | Client story 2 | Approved photo of the client in a real training session. | Portrait | 4:5 | 1200×1500px | — | **Essential** |
| `images/client-training-03.jpg` | Client story 3 | Approved photo of the client in a real training session. | Portrait | 4:5 | 1200×1500px | — | **Essential** |
| `videos/client-testimonial-01.mp4` | Video review 1 | Client describing their experience at REAL BOXING (needs written permission). | Vertical or landscape | 16:9 | 1080p (MP4 / H.264) | 20–45 seconds | Optional |
| `videos/client-testimonial-02.mp4` | Video review 2 | Client describing their experience at REAL BOXING (needs written permission). | Vertical or landscape | 16:9 | 1080p (MP4 / H.264) | 20–45 seconds | Optional |

## Logo files

Already in `images/` (the client's logo): `logo.png`, `logo-192.png`, `logo-96.png`, `favicon-64.png`, `apple-touch-icon.png`, `og-default.jpg`. See README → "The logo".
