# FOLLOW-UP FIX PASS: AmaDerrp polish — hero portrait is in shadow

Repo: C:\AI\Projects\amaderrp-site, branch codex/amaderrp-polish-2026-11-29, base commit 9e861c7. Continue on the same branch. Do NOT push or deploy.

The polish pass scored 100/100/100/100 Lighthouse and the layout/nav/schedule/CTAs are good. But a visual review of the local preview screenshot (127.0.0.1:4190, desktop) found defects Lighthouse cannot see. Fix ONLY these, then re-verify:

## Fix 1 — CRITICAL: hero character portrait renders at ~20% brightness
In the arched hero card, Ama's full-body V3 art is heavily darkened — as if a dark overlay, multiply blend, low opacity, or brightness filter sits over the image, on a dark brown card background. Her art is the hero; it must be at full brightness.
- Find and remove whatever dims it: overlay divs, ::before/::after veils, filter: brightness(), opacity < 1, mix-blend-mode, or a dark background showing through a transparent PNG.
- Give the inside of the arch a light cream/paper background (#FFF6E0 / #F7F5EF) so the character pops the way she does on her original sheet.
- The img element itself: opacity 1, no filter, object-fit contain, full body uncropped — as before.
- Verify by screenshot: sample/inspect the rendered hero — the character's face, ice-blue top, and crystal trim must be clearly visible at normal brightness, comparable to the source asset.

## Fix 2 — stray clipped branch graphic inside the card
A black branch/vine element is clipped at the top-left inside the arch, overlapping the art. It reads as a rendering bug, not decoration. Remove it, or move it fully outside the card as a deliberate frame accent — if it cannot sit cleanly, delete it.

## Fix 3 — "In the studio" section glare
That section has a harsh pale glare blob in its top-right that washes out the Sunday column and clashes with the rest of the page. Reduce that radial glow to a subtle warmth (low opacity, no hard bright patch) or remove it. Text contrast for all three day columns must be even across the section.

## Fix 4 — hero headline contrast
The giant "AmaDerrp" headline is near-black on mid-green — it sinks into the background. Restyle to her wordmark canon: white-to-mint gradient lettering (chunky, on the wood-sign feeling) or cream #FFF6E0 with a deep-frame #152A1B / wood #8A5A33 shadow/offset. Keep the size and position; only fix colour treatment and legibility.

## Re-verify and report
- npm run build clean; Lighthouse mobile still 100/100/100/100 target, zero CLS, LCP does not regress materially.
- Screenshot desktop hero + 360px hero and describe what changed in each of the 4 fixes.
- Reduced-motion, mobile menu, VGen-only commissions, and price-toggle behaviour unchanged.
- Append a "Follow-up fixes" section to POLISH-REPORT.md and commit on the same branch. Do not push.
