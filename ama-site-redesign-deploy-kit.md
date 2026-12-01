# AmaDerrp Site — Redesign Preview Deploy Kit
Prepared 2026-12-01. Goal (Joshua): back up the current live design, build the forest redesign with REAL data, and let Ama view it — **without risking her live site**.

## The shape of the job (read first)
- Do NOT overwrite production to show her. Cloudflare gives preview deployments: the redesign ships to a **preview URL**; her current site keeps serving untouched. "Backup" then means two independent rollback layers, both verified before any redesign code is written:
  1. **Git tag** of the exact production commit (`pre-redesign-2026-12-01`).
  2. **Cloudflare deployment/version ID** of the current production deploy, written down (dashboard rollback point).
- Promotion to production is a **separate, later GO** that only happens after Ama sees the preview and rules. No agent promotes on its own.

## Gates (run in order; stop on any FAIL)
- **Gate 0 — Verify (read-only):** repo `x1manPsychopath/amaderrp-site` cloned and clean (`git status` empty), on the production branch; current live URL loads (https://amaderrp-site.phillips-joshua0108.workers.dev); identify whether deploys are Pages or Workers and where the production deployment/version is listed. Report all of it back before touching anything.
- **Gate 1 — Backup:** create and push tag `pre-redesign-2026-12-01` on the production commit; record the current Cloudflare production deployment/version ID in a `BACKUP-2026-12-01.md` note in the repo (tag name, commit SHA, deployment ID, live URL, date). Verify the tag exists on the remote.
- **Gate 2 — Build (branch `redesign-forest-v2`):** implement the closed prototype spec with real data:
  - Forest palette: #1F4D2E / #152A1B / #3ED598 / #22B573 / #FFF6E0 / #F7F5EF / #8A5A33 / #E7549A / #FFE98A; one-page scroll, sticky anchor nav.
  - Real logo `AmaDerrp_logo_2.png` in the header slot (~44px, drop shadow on #152A1B) and hero slot (large); plain-text "AmaDerrp" kept in footer.
  - Final hero text: tagline "COZY, CHAOS FILLED ILLUSTRATION & CRYPTID LORE", headline "Welcome to the Derrpy Woods of AmaDerrp", pill "CHAOS, HONKS & LORE".
  - Her real intro verbatim; schedule Tue (Adventure Tuesday, Art) / Thu (flex) / Sun (Art n Goose Shenanigans), 5:00–10:00 PM ET; Tuesday icon = palette (not mushroom).
  - Commissions: VGen only (https://vgen.co/amaderrp), Headshot/PFP $30, Bust-up $50, Full Body $80; Bits ladder 100/500/1,000; commercial licence note; **no DM/contact-for-commissions form anywhere**. Never use the invalid discord.gg/PyetPxNPQX invite.
  - Gallery: her real pieces from the repo, filters Character Design / Cryptid Journals / Derp Doodles, washi-tape frames.
  - Working !honk (counter, goose animation, party hat at 10). Hidden menagerie of 6 critters + footer line.
  - Dynamic layer: goose tracks done properly (a goose periodically waddles across a section leaving fading webbed footprints; tracks along scroll margins), drifting fireflies, hover glow on frames; `prefers-reduced-motion` = static; cursor effects off on touch.
  - Sub tiers: T1 Derpling, T2 Cryptid (priority requests), T3 (+ raffle) — no invented names/prices.
- **Gate 3 — Preview deploy ONLY:** deploy the branch as a preview (Pages preview deployment or Workers preview version). Production deploy must not change — verify the live URL still serves the old design afterward.
- **Gate 4 — Report:** hand back the preview URL, the Gate 1 backup record, and screenshots (hero, gallery, commissions). STOP. Promotion waits for Ama's ruling + Joshua's explicit GO.

## Paste-ready agent prompt (Antigravity / Codex)
```
Work in the amaderrp-site repo. Follow the kit in this workspace (ama-site-redesign-deploy-kit.md) gate by gate, in order, and report back at each gate before continuing. Gate 0 is read-only: confirm the working tree is clean, the production branch, the live URL responding, and whether deploys are Cloudflare Pages or Workers. Gate 1: tag the production commit as pre-redesign-2026-12-01, push the tag, and write BACKUP-2026-12-01.md with the tag, commit SHA, and the current Cloudflare production deployment/version ID. Gate 2: on a new branch redesign-forest-v2, implement the redesign exactly per the kit's Gate 2 spec using only real data and assets already in the repo (real logo PNG, real gallery art, real intro text) — no placeholder images, no invented prices, tiers, or links; if a real asset is missing, stop and report rather than substituting. Gate 3: deploy a PREVIEW only, then verify the production URL still serves the old design. Gate 4: report the preview URL, the backup record, and screenshots. Never deploy to production, never merge the branch, never delete the tag.
```
