# All routines (scheduled runs) — Europe/Istanbul

Routines are platform objects and cannot be exported as files. This list comes from the CEO's exported routine text (`reference/ROUTINES_CEO_2026-12-08.md`), agent profile text and agent transcripts (searched 2026-12-09). Only the CEO digest has its saved prompt text; for the others the prompt below is a reconstruction (marked) — re-create them with these texts.

| # | Bot | Routine | Schedule (TSİ) | Status |
|---|---|---|---|---|
| 1 | CEO | Günlük YZ maliyet düşürme raporu | daily 18:00 (`0 18 * * *`, ±15 min) | active (exported text) |
| 2 | X Editörü | Daily drafting run | daily ~19:00 | active (created 2026-12-05) |
| 3 | X Editörü | Weekly review + next week's plan | Sundays ~20:00 | active (created 2026-12-05) |
| 4 | Site Avcısı | Daily lead/demo/approval run | daily ~10:00 | active; owner asked whether to pause (unanswered) |
| 5 | Ürün Atölyesi | Product drafts | weekdays ~11:00 | active (created 2026-12-05) |
| 6 | Ürün Atölyesi | Turkish weekly summary | Mondays ~10:00 | active (created 2026-12-05) |
| — | CEO (proposed) | HQ dashboard refresh | — | not created |
| — | Pasif gelir hatları | Radar 09:30 daily / Acı Nokta Mon 10:30 / WhatsApp lead Tue 10:30 | suggested crons | creation not verified |
| — | Onay Paneli Worker | Cloudflare cron retry/cleanup | `*/5 * * * *` | Cloudflare-side, survives |

Other bots (Kanal Ağı Direktörü, Senarist, SEO Uzmanı, Kapak Direktörü, Rakip İstihbaratı, AI Influencer Yöneticisi, Klip Ustası, Fırsat Analisti, SaaS Ustası, Araç Kaşifi, QA ve Gelir Analisti): no routine found.

## 1. CEO — Günlük YZ maliyet düşürme raporu (saved prompt, exported 2026-12-08)

```text
Daily Turkish report of AI cost-saving content from the last ~24h:
(a) hidden GitHub repos / OSS alternatives to paid AI tools,
(b) free AI tool plans/trials/credits/promos,
(c) free or cheap APIs (OpenRouter :free etc.),
(d) CLI tool tips (Codex CLI, Claude Code, OpenCode, Gemini CLI...),
(e) notable launches that change cost/quality; flag price increases.
Sources: curated SOURCES list in the dashboard canvas "YZ maliyet tasarrufu paneli", @JamesMalsawm, @ersinkoc, the owner's X home timeline, public X search, web checks. Verify, never invent.
Update canvas arrays OFFERS, REPOS, CONTENT, SOURCES (dedupe, mark expired, refresh LAST_UPDATED).
Send 5–8 top items grouped by type with links + the dashboard link.
```
Restore note: the canvas id changes on the new account; recreate the canvas from `projects/canvases/9ba09fdc-…/source.canvas.tsx` first, then point the routine at the new id. Optionally push the data to the yz-maliyet-paneli Worker (`projects/yz-maliyet-paneli/README.md`).

## 2. X Editörü — daily drafting run (reconstructed)

```text
Every day ~19:00 Europe/Istanbul, after the 18:00 digest:
1. Read the X plan canvas ("AI for less") and today's digest canvas.
2. Pick 2–3 items that fit the pillars (free tiers/offers, cheap APIs, hidden GitHub repos, CLI/agent cost tips, price comparisons/warnings). Skip anything already drafted in the X dashboard.
3. Verify every claim on the official/primary source this session; record URL + checked date. Test repos/CLI tips on the box where feasible; say "tested" only if run.
4. Write English drafts (each part ≤280 weighted chars), label opinions "My take:", sources in a reply part.
5. Save each draft via the X dashboard bot API: POST /api/bot/drafts {text, thread_parts, sources, fact_check, pillar, scheduled_for, status:"needs_review"}. Never approve.
6. Log the run: POST /api/bot/bots/x-editoru/log {level, message, mark_run:true}.
7. Send the owner a short Turkish summary with copy-ready text and any stale-draft warnings. Never post, reply, like, follow, repost or DM.
```

## 3. X Editörü — Sunday weekly review (reconstructed)

```text
Sundays ~20:00 Europe/Istanbul: read the week's drafts and statuses in the X dashboard and only real public/API metrics of posted items (no estimates). Report in Turkish: what was posted, what worked, stale/expired drafts to fix or reject, and next week's calendar (posting window 18:30–20:30 TSİ, 1–2 original posts/day). Log the run in the dashboard.
```

## 4. Site Avcısı — daily run (reconstructed from profile)

```text
Daily ~10:00 Europe/Istanbul: find Turkish local businesses without a website (top 10 cities, high-willingness sectors), dedupe against the CRM, build a one-page Turkish demo site on workers.dev (noindex, "Demo" label, real data only), QC it, draft a short personal email with the demo link (no price), raise one approval card per email (max ~20/day), check replies, update the CRM Page and send a Turkish daily summary. Never send without the owner pressing Send.
```

## 5–6. Ürün Atölyesi (reconstructed from profile)

```text
Weekdays ~11:00: research demand signals (Etsy/Gumroad search, Turkish needs) and produce 1–2 new digital product drafts (files + listing drafts for Gumroad/Etsy/Shopier with evidence-based prices), update the catalog Page, ask for approval. Mondays ~10:00: Turkish weekly summary (pending approvals, live products, sales only if the owner shared them, spend).
```
