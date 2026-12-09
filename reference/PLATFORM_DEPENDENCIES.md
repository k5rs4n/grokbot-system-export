# PLATFORM_DEPENDENCIES - what may stop when the Grok Bot premium subscription ends

**Honest caveat:** the exact behaviour at expiry is **not known**. The usage tool shows the weekly limit (Ultra plan,
resets Wed 2026-12-09 02:06 TSİ) but no expiry date or end-of-plan policy. Everything below is a classification by
*where the thing lives*, not a confirmed statement of what the platform will do. Treat "may stop" as "assume it stops".
Assume the worst: agents, memory, routines, box, Pages and connectors become unavailable at once, and plan for restoring
from this backup. If some of it keeps working, that is a bonus.

## A. Lives inside the platform (may stop / become unreachable)
| Feature | What is lost | Backed up here? | Mitigation |
|---|---|---|---|
| Grok Bot agents (15: CEO + 14 specialists) | live chats, per-agent transcripts, built-in memory, store.db | Prompts/persona texts: yes (`01_AGENTS/prompts/`, `platform_personas/`, `agent_registry.json`). Conversation history: **no** (transcripts are not exported) | Re-create agents elsewhere from prompts (`recreation_guide.md`). Anything an agent "remembered" but never wrote to a file is lost; the shared files + PROGRESS/TASK_REGISTRY are the real memory |
| Routines / scheduled tasks | CEO daily AI-cost digest (18:00), X Editörü daily 19:00 + Sunday 20:00, Site Avcısı daily ~10:00, Ürün Atölyesi daily ~11:00 + weekly | Definitions as text: yes (`07_AUTOMATIONS/configurations/ROUTINES_CEO.md`, `ROUTINES_ALL.md`). The schedules themselves cannot be exported | Recreate with cron + any LLM API (see recreation guide) |
| Canvas Pages (dashboards, CRM page, product catalog, daily digest dashboard, HQ dashboard Page) | hosted pages at cursor.com/canvas/... | Source data and generator scripts: partly (hq-dashboard writes static HTML; digest data lives only in the Page). The Page *sources* are **not** exported by this script | Re-generate from `04_SAAS/source_code/hq-dashboard`; the digest/CRM Pages' content is in files only where an agent wrote them (e.g. `site-avcisi/crm.json`) |
| The box (`/workspace`, 8 vCPU, no GPU, 103 GB disk) | all files, installed tools, venvs, models (4.6 GB), caches, running background jobs | Everything important is copied to `AI-BUSINESS-ECOSYSTEM` (see inventory). Excluded: venvs, node_modules, model weights, >50 MB media | Keep the zip off-box (Drive done; GitHub only after owner approval). The box can also be replaced at any time, even before expiry |
| Connectors via platform OAuth (Gmail, Drive, Calendar, X, Canva, Higgsfield, Cloudflare, Firecrawl, Apify, GitHub) | the agent's ability to act; the platform holds the OAuth grants | Not applicable (no tokens exported, by design) | The underlying accounts remain the owner's. Re-authorize in the new platform. Revoke old grants in each service's security page when leaving |
| Built-in GenerateImage / GenerateVideo / other paid built-ins | image/video generation tools | Generated assets that exist as files are backed up (small ones) | Replace with local tools (ComfyUI/FLUX on the PC) or other APIs. Higgsfield had 5,995.6 credits left on an ended plan: unused |
| Cloud/coding agents, Cursor-hosted code tools, SendToAgent / agent collaboration | agent-to-agent messaging | The file-based handoff protocol (`07_AUTOMATIONS/scripts/handoff.py`, `workflows/handoffs/`) is platform-independent | Use the handoff files + task registry with any orchestrator |
| Memory (RecallMemory, bot store `/cursor/stores/...`) | stored facts/preferences | **Not exported** (no export tool). Key facts are repeated in the docs | Copy anything you need from chats while still active |
| Usage limits / plan | n/a | n/a | Nothing to back up |

## B. Survives independently of Grok Bot (owner's own accounts/machines)
| Item | Why it should survive | Caveat |
|---|---|---|
| Cloudflare Workers + D1 + Access on the owner's account: `x-panel` (X dashboard), `sayfa-degisim-izleyici` preview, Zero Trust org | They run on Cloudflare's free tier, billed to nobody; no Grok Bot runtime is involved | The Cloudflare *connector* in Grok Bot stops working. Manage via wrangler/dashboard. D1 data is not in this file backup - export it (`wrangler d1 export`). The cron monitor keeps running and will use Workers AI quota. The test-phase preview Worker may still have `TEST_ROUTES=1` - review it |
| Google Drive files (AI-HQ mirror, this backup) | Stored in the owner's Google account | Drive connector from Grok Bot stops; access via drive.google.com |
| Local PC `C:\GrokStudio` (video pipeline, models, outputs) | Plain folder on the owner's Windows PC | PC was **offline since ~Dec 5**, so its state was never verified from the box; the box copy of the pipeline scripts is in `02_YOUTUBE/production_workflows/grokstudio/` |
| GitHub repos | would survive **if pushed** | **Nothing has been pushed.** A local git repo is prepared (`AI-BUSINESS-ECOSYSTEM-git`); pushing needs owner approval (`GIT_PUSH_INSTRUCTIONS.md`). GitHub account seen via connector: k5rs4n |
| Third-party accounts created by agents | e.g. none created for X posting, email sending, stores | No store (Gumroad/Etsy/Shopier) or payment accounts exist yet; X account @old_laik and Gmail are the owner's |
| Open-source tools installed on the box | Re-installable from `05_GITHUB_LAB/installation_guides` | Licence red flags are in `discoveries.csv`/REGISTRY (Piper TR voice non-commercial, etc.) |

## C. Needs attention before expiry (action list for the owner)
1. Keep an off-box copy of the zip (Drive done after verification; GitHub optional, needs approval).
2. Export Cloudflare D1 databases (x-panel-db, sayfa-degisim-izleyici) with `wrangler d1 export`.
3. Rotate the `x-panel` bot bearer token if you will keep the Worker deployed (the old value existed on the box).
4. Review/disable the test-phase `sayfa-degisim-izleyici` Worker (`TEST_ROUTES`), or delete it, if not needed.
5. Decide on the 16 Site Avcısı demo emails, 4 Ürün Atölyesi products, X drafts - all awaiting the owner; nothing was sent/published.
6. Copy any important chat-only knowledge (memory) elsewhere.
7. Revoke OAuth grants of connectors you will no longer use.
8. Read the Turkish/English status Pages while available; they are not exported.
