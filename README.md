# REAL BOXING — website

Black and gold website for **REAL BOXING, Dubai**. Plain HTML, CSS and JavaScript — no build step, no frameworks, no third-party scripts. Every photo, video and piece of text is a short grey placeholder until the client supplies the real thing.

```
index.html  about.html  fighters.html  fighter.html  clients.html  coaching.html  contact.html
privacy.html  terms.html  404.html
js/config.js     ← ALL text, prices, fighters, reviews, contact details and the photo/video list
js/site.js       ← the code (header, footer, cards, gallery, form). Normally never edited.
css/styles.css   ← design. Colours are the variables at the top.
images/  videos/ ← drop the client's photos and videos here
fonts/           ← Bebas Neue + Inter, self-hosted
tools/           ← three small helper scripts (see the end)
```

**Preview locally:** `cd real-boxing && python3 -m http.server 8000`, then open `http://localhost:8000`.

---

## 1. Replacing photos and videos

There is nothing to edit in code. **A file with the correct name, put in the correct folder, replaces its placeholder automatically.**

1. Open **`ASSETS-GUIDE.md`**. It lists every slot with its exact **filename**, which page and section it sits in, the shape (orientation and ratio), the size to export at, and for videos the length.
2. Rename the client's file to that exact filename. Names are case-sensitive and must match exactly, including the extension (`waleed-portrait.jpg`, not `Waleed-Portrait.JPG` or `.jpeg`).
3. Put **photos in `images/`** and **videos in `videos/`**.
4. Refresh the browser (hard refresh: Ctrl/Cmd + Shift + R). The placeholder is gone and the real file is showing.

Examples:

| Client gives you | Rename to | Put in |
|---|---|---|
| Portrait of Waleed for the "Meet the coach" section | `waleed-portrait.jpg` | `images/` |
| Photo of Waleed for the introduction | `waleed-intro.jpg` | `images/` |
| First fighter's card photo | `fighter-01.jpg` | `images/` |
| 15-second gym clip for the top of the homepage | `real-boxing-training.mp4` | `videos/` |
| Padwork photo for the gallery | `boxing-gallery-01.jpg` (gallery videos are `boxing-gallery-video-01.mp4` and `-02`) | `images/` |

Rules of thumb:
- **Shape:** each slot has a fixed shape (for example 4:5 portrait or 16:9 landscape). A photo in a different shape is cropped to fit, so keep faces away from the edges.
- **Size:** photos as JPG, quality 80–85, no larger than about 400 KB each (resize first — phone photos are far too big). Videos as MP4 (H.264), the hero clip under about 8 MB, 10–20 seconds, no audio needed.
- **No hero video?** Supply `real-boxing-hero.jpg` (wide photo) instead and the homepage uses it automatically.
- **Don't have one?** Leave it out. That slot just keeps its grey placeholder; nothing breaks.
- **Check progress** any time: `node tools/check-assets.js` lists what is in place and what is still missing.
- Only use media the client owns or has permission to publish (especially fighters and clients).

### The logo
Files in `images/`: `logo.png` (master), `logo-192.png` (hero and footer), `logo-96.png` (header), `favicon-64.png`, `apple-touch-icon.png`, `og-default.jpg` (the picture shown when the site link is shared on WhatsApp/Instagram). To use a sharper logo, replace these files keeping the **same names and sizes** (192, 96, 64, 180 px square; 1200×630 for `og-default.jpg`).

---

## 2. Replacing text

Open **`js/config.js`** in any text editor. Every empty value `''` is showing a grey hint on the site. **Type the real text between the quotes** and the hint disappears. Keep the quotes and the comma at the end of the line. If the text contains an apostrophe, write it as `’` (curly) or put a backslash first: `Waleed\'s`.

After saving, refresh the browser.

### Contact details (footer, contact page, WhatsApp buttons)
```js
contact: {
  whatsappNumber: '971501234567',     // digits only, country code first, no + or spaces
  email: 'info@example.com',
  phoneDisplay: '+971 50 123 4567',   // how the number is displayed
  location: {
    venueName: 'Gym name',
    streetAddress: 'Street, area',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=...',   // see below
```
- **WhatsApp:** once the number is in, every "Book now" / "Enquire" / WhatsApp button opens WhatsApp with a ready-written message. Until then they send visitors to the enquiry form.
- **Map:** on Google Maps search the gym → Share → *Embed a map* → copy only the link inside `src="…"` → paste it into `mapEmbedUrl`.
- Instagram links are already set.

### Waleed (home page "Meet the coach" and About page)
```js
coach: {
  fullName: 'Waleed Surname',
  shortBio: 'Two or three sentences.',
  experience: '10 years coaching',
  background: '...', qualifications: '...', philosophy: '...', achievements: '...',
```
The **About page story** is the `sections` list. Fill `text` for each part (leave a blank line between paragraphs by typing `\n\n`):
```js
{ title: 'Boxing background', hint: 'Waleed’s own boxing career.', text: 'His real text here.' },
```
Delete a whole `{ … },` line to remove a section. **Credentials** work the same way (`value: '…'`). The seven **philosophy** lines are suggestions — edit the `text` or the `title` as the client wants.

### Prices, durations and services
```js
services: [
  { id: 'private', title: 'Private Boxing Coaching', short: 'One-to-one coaching built around you.',
    suited: 'Beginners to experienced boxers', duration: '60 minutes', price: 'AED 000' },
```
- `price` is shown exactly as typed (write the currency yourself). `priceIsEnquiry: true` shows "On enquiry" for that service; to show a price instead, set it to `false` and fill `price`.
- The group session has an extra `format:` line (schedule, class size).
- `short` is the one-line description; edit freely.

**Packages** (single, 5, 10, monthly, group): fill `price`, and optionally `availability`. Delete any package line the client doesn't offer.

### Fighters
Each fighter is one block. Fill it in **and set `permissionConfirmed: true`** — until that flag is true the fighter stays hidden, so nothing is shown without their approval.
```js
{ id: 'fighter-01', assetKey: 'fighter-01',
  name: 'Full name', category: 'Professional', classification: 'Professional', division: 'Welterweight',
  nationality: '', record: 'Wins-losses-draws', bioShort: 'One line for the card.', bio: 'Introduction.',
  background: '...', careerInfo: '...',
  highlights: ['Title or result', 'Another'], competitionHistory: ['Event — result'],
  social: 'https://www.instagram.com/…', permissionConfirmed: true }
```
Then add their photos as `fighter-01.jpg`, `fighter-01-hero.jpg`, `fighter-01-training-01.jpg` … (see `ASSETS-GUIDE.md`). Each fighter automatically gets their own page (`fighter.html?id=fighter-01`).
Only enter records you have been given; leave blank otherwise.

**A fourth fighter:** in `config.js` change `[1, 2, 3].map` under `fighters:` to `[1, 2, 3, 4].map`, and change the first loop under "/* ---------- Fighters ---------- */", `for (let i = 1; i <= 3; i++) {`, to `i <= 4`. Run `node tools/make-assets-guide.js`.
**Fewer fighters:** the homepage shows the first three; the roster page shows all.

### Reviews (testimonials) and client stories
Real, approved reviews only.
```js
{ id: 't-01', assetKey: 'client-01', name: 'Client name', trainingType: 'Private coaching',
  text: 'Their review.', permissionConfirmed: true }
```
Client stories (`clients.stories`) have `name, level, goals, story, testimonial, permissionConfirmed: true`. Remove the `client-0X.jpg` photo if the client doesn't want one shown — the grey avatar placeholder then stays; to hide a review block entirely, delete its `{ … }` entry from the list.

### Headings and short lines that are in the page files
Main headlines and one-liners (for example "Your next round starts here.", hero text, page intros) are plain text in the page's `.html` file. Open the page, search for the words, and change them. The three-word hero headline is in `index.html` under `class="display hero__title"`.
Shared bits: navigation menu → `nav:` in `config.js`; footer line → `js/site.js`, search "Real Boxing. Real Coaching."

### Legal pages
`privacy.html` and `terms.html` have short drafts with grey hints where the client's own details go (business name, cancellation policy, waiver, governing law). **The client's lawyer should supply or approve the final wording** before launch.

### Gallery (homepage)
The gallery is the `gallery` list built near the top of `config.js` (nine slots). To add a slot, add a line to the list, e.g. `['l', 'Hint text.']` — `'l'` = landscape photo, `'p'` = portrait photo, `'v'` = short video. Photos are then named `boxing-gallery-10.jpg`, etc. Run `node tools/make-assets-guide.js`.

### Colours
Top of `css/styles.css`: `--gold`, `--gold-hi`, `--gold-lo`, `--bg`, `--card`, `--line`. Change them there and the whole site follows.

---

## 3. Enquiry form
The form checks the fields, but **it does not send anything until it is connected**. (It tells the visitor so and offers WhatsApp/email instead.)
1. Create a free form on **Formspree**, **Web3Forms** or **Basin**; copy the form URL (for Formspree: `https://formspree.io/f/xxxxxxx`).
2. Paste it in `config.js`: `form: { endpoint: 'https://formspree.io/f/xxxxxxx' },`
3. Switch on the service's spam protection and email notifications, then send yourself a test enquiry.

## 4. Before launch
1. `node tools/set-domain.js https://www.their-domain.com` — sets the web address everywhere.
2. Fill the contact details (section 2) and the legal pages.
3. Connect the form (section 3).
4. Upload to a static host with HTTPS (Netlify, Cloudflare Pages, Vercel or GitHub Pages): drag the folder in, no build command, publish directory `/`.
5. **Google Search Console:** add the site, verify it, submit `sitemap.xml`. Create/claim a **Google Business Profile** too (most important for "boxing coach Dubai").
6. **Analytics** (off by default), in `config.js`: privacy-friendly `analytics: { provider: 'plausible', plausibleDomain: 'their-domain.com' }`, or Google Analytics `analytics: { provider: 'ga4', id: 'G-XXXXXXXXXX' }` (this shows a cookie notice automatically).

## 5. Helper scripts (need Node.js)
| Command | Does |
|---|---|
| `node tools/check-assets.js` | Lists photos/videos in place and missing |
| `node tools/make-assets-guide.js` | Rebuilds `ASSETS-GUIDE.md` after you change slots |
| `node tools/set-domain.js https://domain` | Sets the live web address in every page |

## Notes
Works in all current browsers and on phones. Animations are subtle and switch off for visitors who prefer reduced motion. Fonts are Bebas Neue and Inter (open licence, in `/fonts`). No stock or AI images are used: the only artwork is the client's own logo.
