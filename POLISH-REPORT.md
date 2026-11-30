# AmaDerrp portfolio polish

Local review on November 29, 2026. Branch `codex/amaderrp-polish-2026-11-29`, starting at `15c8424`. Run `npm run build` and `npm run preview` to review the static output.

## What changed on each route

At 360px the original schedule strip and wrapped navigation occupied the first 281px of every page. The redesigned header uses 63px. A native disclosure holds the six navigation links on mobile and keeps them usable with JavaScript disabled. The active destination has an underline and an accessible current-page state. A missing route has no active destination.

| Route | Before | After |
| --- | --- | --- |
| Home | Schedule, commission status, social links and bordered callouts competed with the artist’s identity. Seven links on this page led to VGen. | The name and intact V3 portrait anchor a forest scene. A schedule pill and two actions sit together. The paper section introduces the three studio nights and links to the archive, with automatic previews when work is published. |
| About | The portrait had nested borders and a separate chat-command badge. Long biography sections sat in matching boxes. | An arched wood frame and a short caption accompany Ama’s first-person introduction. Ruled columns give the art, community and character notes breathing room. |
| Gallery | Five empty categories plus an “All” filter preceded an implementation-oriented message and repeated booking links. | The empty archive points directly to recent Instagram artwork and VGen. Published entries enable only populated filters, a responsive masonry layout, contained images with reserved dimensions and keyboard-accessible originals. Captions appear on hover or focus on desktop and inline on touch. |
| Commissions | Six VGen links, repeated policy panels and badges made the service comparison hard to find. | One VGen action precedes three aligned service rows and concise scope and licensing notes. The existing price switch and both output strings are preserved. |
| Schedule | The schedule appeared above the header, in the introduction, in each night and in a closing panel. Generic Thursday wording obscured its standing title. | The overview leads into the three named nights with Art category, cadence and hours. The dated calendar, Bits ladder, subscriber tiers and VOD collection remain available. |
| Links | A zoomed crop of the full-body character acted as an avatar. Heavy boxes and repeated metadata competed with destination names. | A compact directory preserves all eight platforms in their original order. Each row has a platform icon, name, handle and one link. |
| 404 | The shared chrome dominated the page and a recovery link included a literal route path. | The condensed header, paper surface and crystal divider frame “Lost in the woods,” with direct home and official-links actions. |

## Local measurements

Astro 5.18.2 built all seven pages. The final `npm run build` completed without warnings. Lighthouse 13.6.0 ran against the generated static files on loopback, using headless Chrome 156, the mobile preset, simulated throttling and a fresh Chrome process per route. These are local lab measurements.

| Document | Performance | Accessibility | Best Practices | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Home before | 90 | 100 | 100 | 100 | 2.85 s | 0.130 |
| Home after | 100 | 100 | 100 | 100 | 0.76 s | 0 |
| About | 100 | 100 | 100 | 100 | 0.79 s | 0 |
| Gallery | 100 | 100 | 100 | 100 | 0.75 s | 0 |
| Commissions | 100 | 100 | 100 | 100 | 0.75 s | 0 |
| Schedule | 100 | 100 | 100 | 100 | 0.91 s | 0 |
| Links | 100 | 100 | 100 | 100 | 0.75 s | 0 |
| 404 document | 100 | 100 | 100 | 100 | 0.75 s | 0 |

The 404 Lighthouse row measures the directly served `/404.html` document (HTTP 200). A separate missing-path request to Astro preview returned HTTP 404 and the custom recovery page.

The generated pages contain 1,464 bytes of inline JavaScript each, or 1,809 bytes on Gallery, before compression. There are no external JavaScript bundles. The original 135,114-byte PNG remains available for social previews. The portrait displayed in-page is a 34,270-byte WebP rendition. Baloo 2 is served locally with optional loading. Production dependencies and the lockfile are unchanged.

## Browser and content checks

- Checked all seven documents at 360px and 1440px. No horizontal overflow, broken images, missing image alt attributes, undersized visible controls or uncaught page errors were observed. Mobile menu open, six destinations, and Escape-to-close were checked on every route. With JavaScript disabled, the native menu navigated from Home to Gallery.
- Every page rendered exactly one anchor to `https://vgen.co/amaderrp`. The retired invite token had zero matches in source, local brief and built output. “Art Gloop Discord” is plain text.
- An isolated fixture build exercised two existing draft records against the existing local image. Verified homepage previews, category filtering, reset to All, keyboard caption access and Enter opening the image. The real collection still contains six drafts and zero published pieces.
- The fixture also enabled the existing price flag. The three service rows rendered their original “from” strings and values. The real build rendered “See VGen listing” three times and displayed no prices.
- At both viewport sizes, reduced motion yielded zero active animations on every route. Switching the preference during a running page cancelled reveal animations. Offscreen hero scrolling removed its activity class.

## Motion and fallbacks

| Effect | Implementation | Reduced motion or JavaScript unavailable |
| --- | --- | --- |
| Fireflies and wordmark | Six CSS lights and a slowly shifting text gradient start while the hero is observed. Leaving the viewport stops the animations. | Static lights and gradient. |
| Parallax | One passive scroll handler schedules a transform update for visible scenery and interior section accents. Displacement is capped at 16px. | Layers stay in place. |
| Card and gallery reveals | IntersectionObserver starts short, staggered Web Animations on entry. Initial HTML and CSS keep content visible. | Content is immediately visible. |
| Hover and focus | Artwork and VGen buttons lift and sweep a narrow crystal highlight. Desktop captions also respond to keyboard focus. | Captions still work. Lift, sweep and animated transitions are disabled under reduced motion. CSS hover and focus also work without JavaScript. |
| Navigation and section entry | CSS smooth scrolling and a short entrance on interior pages. | Immediate scrolling and static entry under reduced motion. |

## Assets, constraints and files

Only the checked-in portrait was available. Its original composition includes the viewer’s tagged goose. The entire source composition is retained within the frame. The gallery awaits approved artwork, final alt descriptions and publication by Ama. No gallery drafts were promoted, logo substituted, invite invented or service prices edited.

- Shared foundation and motion — `src/styles/tokens.css`, `src/layouts/Layout.astro`, `src/data/site.ts`.
- Portfolio components — `src/components/CharacterCard.astro`, `src/components/Forest.astro`, `src/components/ArtworkCard.astro`.
- Routes — `src/pages/index.astro`, `about.astro`, `gallery.astro`, `commissions.astro`, `schedule.astro`, `links.astro`, `404.astro`.
- Local assets — `public/ama-v3-fullbody.webp`, `public/crystal.svg`, `public/fonts/baloo-2-latin-wght-normal.woff2` and its accompanying `Baloo-LICENSE.txt`.
- Review record — `POLISH-REPORT.md`. A separate untracked copy of the task brief also contained the retired invite; its literal was redacted locally and the brief was left outside the commit.

## Follow-up fixes

Screenshot review of the local build based on `9e861c7`, November 29, 2026. [Desktop, 1440px](docs/review/hero-1440.png) · [Mobile, 360px](docs/review/hero-360.png).

The portrait now uses normal blending, full opacity and no filter over the paper mat (#F7F5EF). The clipped branch was baked into the top-left of the source. The display WebP removes that ornament and makes the exterior white backdrop transparent. The original PNG is intact. The shared card still fits the entire image with `object-fit: contain`.

For comparison, Chrome rendered the original PNG in the same image box. Across both screenshots, mean brightness differed by less than one level on a 0–255 scale in each sampled area (face, ice-blue top and crystal sleeve trim). The full figure and its margins are visible at both widths.

The hero name now uses solid cream with wood and deep-frame shadows at the existing size and position. All three studio columns use the same paper surface; the radial highlight has been removed from this section.

### Verification

The production build completed without warnings. Mobile Lighthouse used the same local static-file setup as the baseline. Home LCP was 0.75 s against 0.76 s at the base commit. The 404 row measures the directly served error document.

| Document | Performance / Accessibility / Best Practices / SEO | CLS | LCP |
| --- | --- | ---: | ---: |
| Home | 100 / 100 / 100 / 100 | 0 | 0.75 s |
| About | 100 / 100 / 100 / 100 | 0 | 0.75 s |
| Gallery | 100 / 100 / 100 / 100 | 0 | 0.75 s |
| Commissions | 100 / 100 / 100 / 100 | 0 | 0.75 s |
| Schedule | 100 / 100 / 100 / 100 | 0 | 0.94 s |
| Links | 100 / 100 / 100 / 100 | 0 | 0.75 s |
| 404 | 100 / 100 / 100 / 100 | 0 | 0.75 s |

At 360px and 1440px, all seven documents had zero active animations under reduced motion, no horizontal overflow, and exactly one commission link to the canonical VGen URL. The mobile menu opened, exposed six destinations and closed with Escape. With JavaScript disabled it navigated to Gallery. An isolated build rechecked the enabled price flag against its three existing “from” values; the production build rendered “See VGen listing” in all three service rows.

## Final polish (Antigravity)

Visual QA and screenshot verification on November 29, 2026 (`antigravity/final-polish-2026-11-29`, branched from `d443831`). Before and after screenshots for every route at 1440px and 360px are recorded in `docs/review/final-before/` and `docs/review/final-after/`.

### Defect log (found / fixed / left-and-why)

| Area / Route | Found | Fixed | Left & Why |
| --- | --- | --- | --- |
| Hero & About character card (`/`, `/about`) | The previous `public/ama-v3-fullbody.webp` display copy was derived from the older sheet source containing the viewer's purple `ENDYB` StreamAvatars goose, a horizontal bottom guide line, and background-removal edge artifacts. A decorative `.orbit` ring outline also crossed behind the figure inside `.portrait-mat`. | Moved the operator-supplied clean full-body PNG (`1080×1920`, opaque white background, no guide lines, no branch signature, no goose) to `public/ama-v3-fullbody.png` unedited. Generated an optimized `495×880` display copy at `public/ama-v3-fullbody.webp` (37,928 bytes) whose exterior ground matches the card's paper interior (`#F7F5EF`) so the figure sits seamlessly on paper with `object-fit: contain`, no drop-shadow/glow/filter, wood arch frame intact, and deep-forest caption bar preserved. Removed the interior `.orbit` ring. | None. Original PNG (`public/ama-v3-fullbody.png`) kept completely unedited. |
| Hero background (`/`) | `.moon-ring` rendered a 38rem faint circular ring outline and double box-shadow halo crossing behind the headline and through the arched character card. | Removed `.moon-ring` from `src/components/Forest.astro` and `src/styles/tokens.css` while preserving the fireflies and treeline silhouette. | None. |
| "In the studio" & interior paper sections (`/`, `/about`, `/gallery`, `/commissions`, `/schedule`, `/links`, `/404`) | `.sheet` constrained its own width (`width: min(100%, 80rem)`) and `.interior` added `margin-block` and `width: min(calc(100% - 1.25rem), 76rem)`, leaving forest-deep `#152A1B` gutters exposed on both sides like a floating inset box. `.sheet` also rendered a top-right radial glare (`radial-gradient(ellipse at 95% 0%, #fff6e0, transparent 40rem)`), a 3px multicolour `.sheet::before` top line, and a diagonal `.section-wash` stripe across interior pages. | Made `.sheet` full-bleed (`width: 100%`, flat `background: var(--paper)`) edge-to-edge across all routes and placed the inner content inside `.wrap` (`width: min(100%, 80rem); margin-inline: auto; padding-inline: var(--gutter)`), matching the header, hero, and footer alignment system. Removed the radial glare, removed `.sheet::before`, and removed `.section-wash`. | None. All copy and schedule content preserved byte-for-byte. |
| Callout, quote, and gallery notice surfaces (`/about`, `/gallery`, `/schedule`) | `.gallery-note`, `.callout`, and `.bio-quote` used an off-token two-tone gradient (`linear-gradient(120deg, #ebe4d4, #e6ece2)`). | Replaced with flat palette token `background: var(--cream)` (`#FFF6E0`) and a subtle `1px solid var(--line)` border for clean separation against `--paper` (`#F7F5EF`). | None. |
| Secondary text & time contrast (`/schedule`, `/404`) | `.muted` and `.time` classes were referenced in `schedule.astro` and `404.astro` without explicit rules in `tokens.css`. | Wired `.muted` and `.time` to `color: var(--muted)` (`#435847`, >7:1 contrast on `#F7F5EF` paper) with `0.9rem` weight-600 styling on `.time`. | None. |
| Gallery archive (`/gallery`) | All six artwork entries in `src/content/artworks/` have `draft: true`, so the public gallery renders the "The archive is coming soon" notice pointing to Instagram and VGen. | Verified layout, contrast, tap targets, and single VGen CTA at 1440px and 360px. | Left as honest drafts per hard rule ("Gallery stays as honest drafts until Ama approves real images"). |

### Lighthouse mobile verification (after final polish)

Measured with Lighthouse 13.6.0 (mobile preset, simulated throttling, headless Chrome) against the production build (`npm run build`):

| Document | Performance | Accessibility | Best Practices | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Home (`/`) | 100 | 100 | 100 | 100 | 0.75 s | 0 |
| About (`/about/`) | 100 | 100 | 100 | 100 | 0.76 s | 0 |
| Gallery (`/gallery/`) | 100 | 100 | 100 | 100 | 0.75 s | 0 |
| Commissions (`/commissions/`) | 100 | 100 | 100 | 100 | 0.75 s | 0 |
| Schedule (`/schedule/`) | 100 | 100 | 100 | 100 | 0.93 s | 0 |
| Links (`/links/`) | 100 | 100 | 100 | 100 | 0.75 s | 0 |
| 404 (`/404.html`) | 100 | 100 | 100 | 100 | 0.75 s | 0 |

## V3 transparent cut-out swap (Antigravity)

Swapped the character card portrait to Joshua's transparent-background cut-out on branch `antigravity/cutout-swap-2026-11-29` (from `9ca3926`).

- **Source file & alpha verification:** `AmaDerrp_v3_cutout.png` (`1080×1920`, RGBA, 663,392 bytes). Alpha channel extrema confirmed at `(0, 255)` with `1,542,129` fully transparent pixels (`α = 0`), `41,500` semi-transparent edge pixels (`1 ≤ α ≤ 254`), and `489,971` fully opaque pixels (`α = 255`).
- **200% edge inspection (`docs/review/cutout-inspect/`):** Rendered at 200% zoom over both paper (`#F7F5EF`) and deep frame (`#152A1B`). Over the card's actual paper background (`#F7F5EF`), the silhouette sits cleanly with zero visible halo, intact ahoge and outer hair strands, and sharp crystal sleeve/boot tips. Over the dark `#152A1B` diagnostic fill at 200% zoom, a faint 1px pale anti-aliasing matte from the original white-ground line-art extraction is visible along outer curves (hair tips, outer crystal points, and boot soles), plus two tiny 1–2px enclosed corner gaps where hair meets the collar/ear that retain white pixels. Per hard rules, the source artwork was not edited, retouched, or re-cut.
- **Assets kept, added, and removed:**
  - Kept `public/ama-v3-cutout.png` (`1080×1920`, RGBA, unedited copy of `AmaDerrp_v3_cutout.png`) and updated `site.characterImage.src` in `src/data/site.ts` to `/ama-v3-cutout.png`.
  - Generated `public/ama-v3-cutout.webp` (`495×880`, RGBA, 84,058 bytes, premultiplied Lanczos downsample saved at WebP `quality=95, alpha_quality=100`, alpha extrema `(0, 255)`) and pointed `src/components/CharacterCard.astro` (`/` and `/about`) to `/ama-v3-cutout.webp`. Preserved the wood arch frame, deep-forest caption bar, `#F7F5EF` paper interior, uncropped full body, and `object-fit: contain`.
  - Removed `public/ama-v3-fullbody.webp` after confirming via `git grep` that nothing outside `CharacterCard.astro` and historical notes in `POLISH-REPORT.md` referenced it.
  - Kept `public/ama-v3-fullbody.png` (canonical master) completely untouched.
- **Verification & screenshots:** Recorded before/after full-page screenshots at 1440px and 360px in `docs/review/cutout-before/` and `docs/review/cutout-after/`, plus 200% crops of the rendered home character card (`home-card-200pct*.png`). Verified 1 VGen link per page across all 7 built documents, 0 occurrences of the retired Discord invite, `showPrices: false` untouched, 0px horizontal overflow at 360px, and Lighthouse mobile `100 / 100 / 100 / 100` (`CLS 0`, `LCP 0.8 s`) on both `/` and `/about/`.


