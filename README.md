# grokbot-system-export — @old_laik's Grok Bot multi-agent system

Portable documentation of the owner's whole Grok Bot setup (snapshot **2026-12-09**, Europe/Istanbul): 15 bots, their roles, reporting lines, rules, routines, memory, dashboards and lessons learned. Use it to recreate the system on a **new Grok Bot account** so it works like the long-used one.

Türkçe özet: [README.tr.md](README.tr.md)

> No secrets are stored here. Wherever a secret is needed the docs say `re-enter manually: <NAME>`. Personal emails are replaced with placeholders such as `<OWNER_GMAIL>`.

## Owner
- X: **@old_laik** · Turkish speaker · Sakarya, Türkiye · Europe/Istanbul (TSİ)
- Building an AI automation agency + AI-powered passive income (digital products, micro-SaaS, YouTube network, website sales).
- Interested in Claude Code, OpenCode, Antigravity and modular, reusable systems.

## The system in one picture
CEO (main Grok Bot) is the hub → YouTube division (Kanal Ağı Direktörü, Rakip İstihbaratı, Senarist, SEO Uzmanı, Kapak Direktörü, AI Influencer Yöneticisi, Klip Ustası) · Product division (Fırsat Analisti, SaaS Ustası) · Platform (Araç Kaşifi, QA ve Gelir Analisti) · Support businesses (Ürün Atölyesi, Site Avcısı, X Editörü). The owner is the only approver. Full Mermaid diagrams: [docs/architecture.md](docs/architecture.md).

## Repo map
| Path | Content |
|---|---|
| `docs/architecture.md` | Org chart, X data flow, approval flow, connectors (Mermaid) |
| `bots/` | One folder per bot: `profile.md` (paste-ready description, routines, rules, skills, status) + copied role prompts |
| `rules/global-rules.md` | Owner-wide rules, approval gates, trust protocol, learned preferences, per-bot summary |
| `memory/` | Exported memory facts + paste-ready Import Memory text |
| `skills/` | User skills (none existed) + recommended skills |
| `routines/ROUTINES.md` | All routines with schedules and prompts |
| `projects/` | Cloudflare dashboards (X Paneli, Onay Paneli, YZ maliyet paneli…), project READMEs, canvas sources |
| `reference/` | Older system docs copied from the box (org, registry, workflows, recreation guide, handover report, progress log) |
| `lessons-learned.md` | Decisions, what worked and failed, chronologically |
| `restore/RESTORE.md` | Step-by-step checklist for the new account |

## Restore in short (details: [restore/RESTORE.md](restore/RESTORE.md))
1. Set the time zone to Europe/Istanbul and paste `memory/memory-import-ready.md` into **Settings → Import Memory**.
2. Reconnect the connectors (Gmail, Drive, Calendar, X, Canva, Higgsfield, Cloudflare, Firecrawl, Apify, AWS Knowledge, ideabrowser, GitHub, Origin, Playwright, Chrome DevTools).
3. Create the 15 bots in the order in `bots/README.md`, pasting each `profile.md` description + the global block from `rules/global-rules.md`.
4. Recreate the canvas Pages from `projects/canvases/`, then update links in the prompts.
5. Restore bulk files from the AI-BUSINESS-ECOSYSTEM backup; re-enter secrets by hand.
6. Point the bots at the Cloudflare dashboards that are still running on your account (new tokens).
7. Recreate the routines from `routines/ROUTINES.md`.
8. Verify each bot (identity, rules, first routine runs).

## Counts
15 bots · 0 user skills · 6 active routines (+3 proposed/unverified) · 3 memory facts (+ a curated import block) · 7 canvas sources · 12 project READMEs.

## What is not here (and why)
- Secrets, tokens, `.env`, OAuth data → re-enter manually.
- Chat transcripts and agent-to-agent messages → not exportable; key decisions are summarised in `lessons-learned.md` and per-bot rules.
- Exact saved prompts of routines other than the CEO digest → not exportable; reconstructed and marked.
- Site Avcısı CRM canvas source → contains third-party business contact data.
- Bulk project files (YouTube packages, builds' code, media) → in the AI-BUSINESS-ECOSYSTEM backup (box + Google Drive).
