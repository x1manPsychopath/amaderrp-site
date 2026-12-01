# AUTONOMOUS TASK: Professional redesign polish for amaderrp-site — beautiful, not clunky

You are Codex in C:\AI\Projects\amaderrp-site (Astro 5 static site, repo x1manPsychopath/amaderrp-site, Cloudflare Pages). Work autonomously on branch `codex/amaderrp-polish-2026-11-29`. Build and verify locally. Do NOT push, deploy, merge to main, or change DNS/Pages settings.

## Who this is for — get this right
AmaDerrp is a Twitch art streamer: Tue/Thu/Sun 5:00–10:00 PM ET in Art — Adventure Tuesday (fixed), Thursday flex, Art n Goose Shenanigans Sunday (fixed). Content: drawing requests/commissions, character design, cryptid journals, art challenges, Goose chaos (!honk), variety gaming.
This site should feel like a professional illustrator's portfolio that happens to be cozy and magical — like the polished creator sites with layered depth, motion, and atmosphere — not a flat template with boxes stacked on it.

## Design canon — do not invent a new palette or character
Palette (exact hexes, use as CSS tokens, do not rename the token system if one exists):
forest #1F4D2E, deep frame #152A1B, mint #3ED598, pill green #22B573, cream #FFF6E0, paper #F7F5EF, wood #8A5A33, pink #E7549A, firefly #FFE98A
V3 character layer on top of that base: jacket deep-teal, ice/crystal blues, burgundy belts, magenta-pink eyes, crystal-shard trim as the decorative motif.

Her OC art rules:
- Use ONLY art assets already in the repo / public assets. Never generate, redraw, trace, or AI-replace her character.
- Full-body character art = framed hero character card, NEVER cropped, never stretched, never used as a faint background watermark.
- The little purple goose with the 'ENDYB' tag is a viewer's StreamAvatars goose — not part of her character. Do not feature it as her mascot.
- Her wordmark style reference: chunky white-to-mint gradient lettering on a wooden sign wrapped in vines. Match that feeling in headings/hero, don't replace her logo file if one exists.

Business rules — hard constraints:
- Commissions: VGen ONLY — https://vgen.co/amaderrp — single clear CTA everywhere commissions are mentioned. No DM-to-commission route, no contact form for commissions, no checkout, no prices added by you. If a price toggle/view already exists, preserve its exact behaviour and wording.
- The Discord invite (retired invite) is INVALID — it must appear nowhere. If no valid invite exists in the repo content, use a plain "Art Gloop Discord" label with no link rather than inventing one.
- Do not invent testimonials, follower counts, sponsors, events, or artwork titles/dates. Use only content already in the collections.

## What "professional, not clunky" means here — do all of it
1. Typography & spacing first: consistent type scale, generous whitespace, one spacing rhythm, aligned grids, no cramped cards, no orphan headings, optical alignment on buttons/pills. This fixes 80% of "clunky" before any effects.
2. Atmosphere: deep forest framing outside, warm cream/paper inside — layered gradients, soft vignette, subtle wood/vine and crystal-shard accents at section edges. Depth via layered shadows, not heavy borders.
3. Motion & effects (tasteful, performant):
   - Drifting fireflies (firefly #FFE98A) in hero / dark sections — CSS/canvas, low count, pause off-screen
   - Gentle parallax on hero layers and section backgrounds (transform only)
   - Scroll-reveal for cards/gallery (IntersectionObserver, fade+rise, staggered) — content must be fully visible if JS fails
   - Hover lift + crystal-shard shine sweep on artwork cards and the commission CTA
   - Smooth page/section transitions, animated gradient on primary headings sparingly
   - ALL motion gated by prefers-reduced-motion: reduce — with it on, site is static and complete
   - No heavy libraries: no GSAP/Three.js/full animation frameworks. Vanilla CSS/JS + Astro only, unless a dependency already exists in package.json.
4. Hero: framed full-body character card, her name/wordmark large, one-line positioning (art commissions + cozy chaos streams), schedule pill (Tue/Thu/Sun 5–10 PM ET), two CTAs only: "Commission on VGen" and "Watch on Twitch". Uncluttered.
5. Gallery/portfolio: masonry-feeling responsive grid, consistent aspect handling without cropping faces/characters badly (object-fit + focal care), hover caption, keyboard-focusable, lazy-loaded images with width/height set (no layout shift).
6. Every page (audit all existing routes, currently 7): consistent header/footer, active-nav state, mobile nav that actually works, 44px+ tap targets, focus-visible styles, semantic landmarks, alt text on all artwork.
7. Performance/accessibility budget — verify, don't claim: npm run build clean, Lighthouse mobile target Performance ≥90, Accessibility/ Best Practices/ SEO = 100, no CLS from images/fonts, total JS stays minimal. If an effect costs the budget, simplify the effect, not the budget.

## Process
Phase 0: Inventory routes, components, tokens, assets, and current Lighthouse/build state. Screenshot-equivalent notes on what's clunky (spacing, alignment, type, contrast).
Phase 1: Fix foundation — tokens, type scale, spacing, layout, header/footer/nav, responsive behaviour.
Phase 2: Hero + atmosphere + effects above.
Phase 3: Gallery, commissions, schedule, about — polish each route to the same standard.
Phase 4: Verify — build clean, Lighthouse run, reduced-motion check, mobile (360px) + desktop check, grep confirms zero invalid invite and exactly the VGen URL for commissions. Write POLISH-REPORT.md: before/after per route, files changed, Lighthouse scores, effects added and their reduced-motion fallback. Commit on the branch. Do not push.

HARD STOPS: you'd need new art, new copy claims, a new invite/link, a price change, or a paid service — stop that item, log it in the report, finish everything else.

Done = a site Ama would be proud to link: cozy forest/crystal world, professional spacing and type, living but calm motion, commissions funnelled cleanly to VGen, and the report + passing build/Lighthouse committed on the branch for human review.
