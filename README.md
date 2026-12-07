# Tahmid Hasan — Freelance Product & AI Developer

A hand-built, single-page portfolio for **Tahmid Hasan**, a freelance product developer in Dhaka. It is written for **remote roles and contract work with agencies, founders, and small teams** — and it promotes what he can own, not just the tools he uses.

Light editorial design: warm paper, ink, cobalt, and a mix of Space Grotesk, Instrument Serif, and JetBrains Mono.

No frameworks, no build step, no dependencies. Open `index.html` or serve the folder with any static server.

---

## Preview locally

```bash
cd portfolio-ai
python3 -m http.server 4173
```

Then open <http://localhost:4173>.

You can also double-click `index.html` — all paths are relative and self-contained.

---

## The page

1. **Hero** — portrait-led, with the positioning line *"Messy work in. Products out."*, availability, location, and résumé CTA.
2. **Client band** — Trust, Evergrow Marketing, CHS Education, Enosis, TIC Innovative, WANAAN, MZ Media.
3. **Selected work** — two full case studies:
   - **Prism** — self-hosted workspace, 69 permission-scoped AI tools, MCP server.
   - **Thoryn Browser** — Electron browser with a local AI co-pilot and 56 browser tools.
4. **More builds** — Thoryn AI, VidTrack, Retain, and TraQ as compact text rows.
5. **Capabilities** — product builds, AI features, automation/integrations, desktop/browser.
6. **Experience & proof** — ongoing freelance work, product engineering, client web builds, hackathons, mentoring, debate.
7. **Stack** — low-code/no-code tools named first (n8n, Vapi, Twilio, Make, Zapier, and more), followed by the custom code stack.
8. **About** — the person behind the work, working style, languages.
9. **Contact** — cobalt panel with email, copy button, LinkedIn, GitHub, and WhatsApp.

---

## What's inside

```text
portfolio-ai/
├── index.html                     # main portfolio
├── resume.html                    # print-ready résumé source
├── 404.html                       # custom not-found page
├── robots.txt
├── sitemap.xml
├── CNAME                          # portfolio.tasinmid.com (GitHub Pages)
├── .nojekyll
├── README.md
└── assets/
    ├── css/style.css              # design system, layout, responsive, reduced motion
    ├── js/main.js                 # menu, reveals, active nav, copy email, progress
    ├── fonts/                     # self-hosted Space Grotesk / Instrument Serif / JetBrains Mono
    ├── img/
    │   ├── tahmid.jpeg            # portrait used in the hero and social card
    │   ├── browser.webp           # Thoryn Browser product screenshot
    │   ├── clients/               # 7 dark-ink client logos for the light theme
    │   ├── og.png                 # 1200×630 social share card
    │   └── favicon.svg
    ├── tahmid-hasan-resume.pdf    # generated from resume.html
    └── og-source.html             # source for the social share card (noindex)
```

---

## Edit the site

### Content
All page copy lives in `index.html`. Sections are marked with comments:

- Hero
- Previously worked with
- Work (two featured case studies + four more builds)
- Capabilities
- Experience
- Stack
- About
- Contact

### Colors and type
Design tokens are at the top of `assets/css/style.css`:

```css
--paper: #f6f3ea;
--ink: #15160f;
--cobalt: #2547f4;
```

The display italics come from Instrument Serif; small labels use JetBrains Mono. Keep new components inside the existing token system so the hierarchy holds.

### Links and contact

The public contact email is **`tasinmid@gmail.com`**. It appears in:

- `index.html` — contact block, mobile menu, footer, `mailto:` links, and Person JSON-LD
- `assets/js/main.js` — the clipboard fallback message
- `resume.html` — the résumé header

To replace it everywhere, search:

```bash
grep -rn "tasinmid@gmail.com" --exclude="*.pdf" .
```

Then regenerate the PDF so the download matches.

Other public links:

- `https://github.com/tasinmid/`
- `https://www.linkedin.com/in/tasinmid/`
- `https://wa.me/8801774087180`

Prism is a private build, so its CTA opens a WhatsApp walkthrough request instead of a dead demo domain.

### Résumé

`resume.html` is a print stylesheet for one A4 page. Edit it, then regenerate:

```bash
google-chrome --headless=new --no-sandbox --no-pdf-header-footer \
  --print-to-pdf=assets/tahmid-hasan-resume.pdf \
  http://localhost:4173/resume.html
```

Check it still fits one page:

```bash
pdfinfo assets/tahmid-hasan-resume.pdf | grep Pages
```

The résumé mirrors the site: automation and no-code tools first (n8n, Make, Zapier, Vapi, Twilio), then AI features, product builds, and desktop/browser work, with the same 69/56 tool counts.

### Social share image

Edit `assets/og-source.html`, then regenerate at 2× and downscale for crisp text:

```bash
google-chrome --headless=new --no-sandbox --hide-scrollbars \
  --force-device-scale-factor=2 --window-size=1200,630 \
  --virtual-time-budget=3000 \
  --screenshot=/tmp/og-2x.png \
  http://localhost:4173/assets/og-source.html

convert /tmp/og-2x.png -resize 1200x630 -strip assets/img/og.png
```

### Client logos

The files in `assets/img/clients/` are transparent WebP logos recolored to dark ink for the light background. CSS controls each logo's height and opacity, so replacing one means keeping the filename and updating the `alt`, `width`, and `height` attributes in the `clients-band` section if the source file changes.

---

## Deploy

### Current preview — GitHub Pages, no custom domain

- **Live:** <https://tasinmid.github.io/portfolio-v2/>
- **Repo:** <https://github.com/tasinmid/portfolio-v2>
- The `CNAME` file is intentionally **not** committed here, so Pages stays on the github.io URL.
- Canonical, Open Graph, sitemap, and robots URLs point at the preview for now.
- The old portfolio and `portfolio.tasinmid.com` remain untouched in `tasinmid/portfolio`.

When it's time to switch to the custom domain:

1. Add `portfolio.tasinmid.com` in the repo's **Settings → Pages** (this commits a `CNAME`).
2. Point the `portfolio` DNS record at GitHub Pages.
3. Change canonical, `og:url`, `og:image`, `twitter:image`, sitemap, and robots back to `https://portfolio.tasinmid.com/`.
4. Regenerate the résumé PDF if its contact line changes.

### Custom domain (the eventual setup)

1. Create a repo (or use the existing `portfolio.tasinmid.com` Pages repo) and copy this folder into it.
2. Push to the default branch.
3. In **Settings → Pages**, deploy from the root of that branch.
4. The included `CNAME` points the site at `portfolio.tasinmid.com`.
5. DNS: `portfolio` should be a `CNAME` record → `<username>.github.io`.

Deploying this folder will replace the old "Builder. Leader. Athlete." portfolio currently served at that domain.

### Netlify / Vercel / Cloudflare Pages

- Build command: **none**
- Output/public directory: the project root (`portfolio-ai/`)
- Everything is static, so all three work out of the box.

After deploying to a different domain, update:

- `<link rel="canonical">`
- `og:url`, `og:image`, `twitter:image`
- `sitemap.xml` and `robots.txt`

---

## Before publishing — checklist

- [x] **Public email confirmed.** `tasinmid@gmail.com` is approved for the site, résumé, and JSON-LD.
- [x] **Numeric claims checked against repo HEAD (Dec 2026).** Prism exposes 69 tools; Thoryn Browser exposes 56 browser tools. Re-check if either repo changes.
- [x] **Hackathon wording confirmed.** "Hackathon champion" and "Hackathon mentor" stay generic, without event names, by owner's choice.
- [x] **Client-logo permission confirmed.** All 7 logos — Trust, Evergrow Marketing, CHS Education, Enosis, TIC Innovative, WANAAN, MZ Media — are cleared for public display.
- [ ] **Deployment on hold.** The owner has not yet approved replacing the live site. Deploy only after explicit go-ahead.
- [ ] **Check all outbound links.** Thoryn AI and Thoryn Browser point to `thorynai.com`; Thoryn Browser's page is the public product link. VidTrack and TraQ point to public GitHub repos. Retain points to its GitHub repo because the old Retain domain no longer resolves.
- [ ] **Replace the portrait** if a cleaner professional headshot becomes available. The current hackathon photo is used in color with a warm, slightly muted treatment.
- [ ] **Add real metrics** to case studies when available (hours saved, leads qualified, reply rate). The Prism interface is labeled as an illustrative preview with sample data.

---

## Technical notes

- Self-hosted fonts, no third-party requests, no tracking.
- Responsive from 360px up; mobile menu with focus trap, Escape close, and focus return.
- Scroll reveals, active section nav, copy-to-clipboard email, scroll progress, and a mobile menu with social links.
- Full `prefers-reduced-motion` fallback.
- Custom 404 page, sitemap, robots, Person JSON-LD, Open Graph/Twitter metadata, and a light 1200×630 social card.
- Screenshots are WebP, lazy-loaded below the fold, with fixed dimensions to avoid layout shift.
- The Prism case visual is a hand-built CSS mock, not an image, so it stays sharp at any size.
- axe-core audit (WCAG 2.1 A/AA + best practices): **0 violations** on the homepage at 1440, 768, and 390 px.
- Résumé is verified at **one A4 page**; the PDF is generated from `resume.html`.

---

Built for Tahmid Hasan · 2026
