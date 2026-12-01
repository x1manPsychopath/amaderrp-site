# AUTONOMOUS TASK (Antigravity): AmaDerrp site — final visual polish, deploy, and live verification

Workspace: C:\AI\Projects\amaderrp-site ONLY. Start from main at d443831 (verify with git --no-pager log -1; if HEAD is not d443831 or the tree is not clean except the two untracked Codex-*.md prompt files, STOP and report). Create branch antigravity/final-polish-2026-11-29. Work autonomously to completion, then ship it as instructed at the end. Do not ask questions unless you hit a HARD STOP.

## Context
The redesign is already live at https://amaderrp-site.phillips-joshua0108.workers.dev (Cloudflare Workers, Git-connected — pushing main auto-deploys). Lighthouse is 100/100/100/100 with zero CLS. The remaining problems are VISUAL, visible in the live screenshot, and Lighthouse cannot see them. Your job is a screenshot-driven visual QA + fix pass, not a redesign and not a metrics pass.

## The defects — verified from the live site screenshot 2026-11-29 21:21 ET

1. HERO CHARACTER CARD — swap in the new clean full-body image (supersedes the halo/guide-line fix)
   - The operator will place a NEW source file in the repo root before you start: `AmaDerrp_v3.png` (1080×1920, white background baked in, alpha fully opaque — verified). It is the same V3 character with NO character-sheet guide lines, NO signature/branch mark, and NO goose at her feet. That is correct: the purple ENDYB goose is a viewer's StreamAvatars goose, not part of her character, so its absence is a fix, not a loss. If the file is missing, STOP and report — do not fall back to the old sheet image.
   - Move it into the project's asset location as the canonical hero source (keep the PNG itself unedited in the repo), generate an optimized WebP display copy from it, and point the CharacterCard at the new display copy. Check where the old sheet WebP (ama-v3-fullbody.webp) is referenced before changing anything else that uses it.
   - Because the new image's white background is baked in and opaque, do NOT place it on the dark brown card interior — it would show as a white rectangle, and do NOT background-remove it (that is how the previous version got its white sticker halo). Instead: make the inside of the arched card white/paper (#F7F5EF / #FFF6E0) so the image's own white ground blends seamlessly. No drop-shadow / glow / outline filter on the figure.
   - Keep: wood arch frame, deep-forest caption bar "CHARACTER DESIGN · V3", full body uncropped (hair spike to boots), object-fit contain.
   - Never edit, redraw, or retouch the original PNG.

2. HERO BACKGROUND — stray giant ring
   - A huge faint circle/ring outline crosses behind the headline and through the character card. It reads as a rendering artifact. Remove it, or confine decorative shapes so nothing crosses the card. Fireflies and the tree silhouette stay.

3. "IN THE STUDIO" SECTION — floating box + glare
   - The section is a dark-brown rectangle inset from the page edges with forest green showing on both sides — it floats, disconnected from the hero above it, and there is a pale glare wash across its top-right corner plus a thin multicolour line along its top edge.
   - FIX: make the section full-bleed (edge-to-edge, like the hero) OR give it the same container width/margins as every other section on the page — one system, not a one-off box. Remove the glare/radial wash entirely: one flat, even background for all three day columns. Remove the thin top-edge line artifact. Keep all copy and the schedule content exactly as-is.

4. WHOLE-SITE VISUAL SWEEP — every route, both widths
   - Screenshot /, /about, /gallery, /commissions, /schedule, /links, /404 at 1440px and 360px BEFORE changing anything (save to docs/review/final-before/) and again AFTER (docs/review/final-after/).
   - On each page check and fix: section background transitions are deliberate (forest/paper alternation, no accidental brown boxes), spacing rhythm is consistent, no washed-out or low-contrast text, no stray gradients/rings/glows, no element clipped by another, tap targets and focus states intact.
   - Log every defect you find in POLISH-REPORT.md under a new "Final polish (Antigravity)" section — found / fixed / left-and-why.

## Hard rules — unchanged, do not break these while polishing
- Commissions: VGen only (https://vgen.co/amaderrp), exactly one VGen link per page as now, no DM route, showPrices toggle behaviour byte-for-byte preserved.
- The invalid invite discord.gg/PyetPxNPQX appears nowhere.
- No invented copy, counts, testimonials, artwork, or events. Gallery stays as honest drafts until Ama approves real images.
- Palette tokens only: forest #1F4D2E, deep frame #152A1B, mint #3ED598, pill green #22B573, cream #FFF6E0, paper #F7F5EF, wood #8A5A33, pink #E7549A, firefly #FFE98A, plus the V3 accents already in tokens.css.
- All motion still gated by prefers-reduced-motion. No new animation libraries or heavy dependencies.
- Performance must not regress: build clean, Lighthouse mobile 100/100/100/100 target, zero CLS, home LCP ≤ 0.9s.

## Ship it — this is part of the task
1. npm run build clean + Lighthouse + reduced-motion + 360px checks pass.
2. Commit all work on antigravity/final-polish-2026-11-29, including the before/after screenshots and the POLISH-REPORT.md update.
3. Checkout main, pull, merge the branch (fast-forward expected). If there is any merge conflict, STOP and report — do not resolve it.
4. npm run build again on main, then git push origin main.
5. Verify LIVE, not just pushed: wait for the Cloudflare Workers deploy, then load https://amaderrp-site.phillips-joshua0108.workers.dev and screenshot the live hero — the character card must show the paper interior with no white halo and no visible guide lines, and the studio section must be flat with no glare. If the old design is still serving, wait 60 seconds and check once more before concluding anything.
6. Final report: branch + merge + push hashes, live verification result with the live screenshot, Lighthouse scores, and the defect log. If any defect could not be fixed without editing her original artwork, say so plainly and leave the artwork alone.

HARD STOPS: HEAD is not d443831, a merge conflict, a fix requires editing/redrawing her original art, a price/VGen/copy change is needed, or the live site does not update after two checks.
