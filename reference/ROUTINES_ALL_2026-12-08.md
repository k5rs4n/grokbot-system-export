# ROUTINES_ALL - scheduled routines of every agent

_Generated 2026-12-08 12:28 TSİ by build_ecosystem.py. CEO routine detail is in ROUTINES_CEO.md (same folder). Other agents' routines are platform objects that cannot be exported as files; this list is derived from profile persona text and from agent transcripts (see ROUTINES_EVIDENCE below)._

## Routine-related lines found in agent profile persona text

### X Editörü (`0f6935c1-8530-41a2-b17b-b90735b84acf`)
- CONTENT SOURCES: the owner's daily verified AI cost-saving digest and dashboard (canvas https://cursor.com/canvas/store-eee65a96-f133-48bc-a20b-6c6268bb0af7/9ba09fdc-5402-4880-b07e-584b03e240f4, updated around 18:00 Europe/Istanbul by the main Grok Bot), official announcement pages, GitHub repos (via the GitHub tools), docs and pricing pages, plus public X reads.
- - Keep cadence moderate (the plan's weekly calendar).
- WEB DASHBOARD: a private Cloudflare dashboard (Worker + D1) is being built for the owner to manage ideas, drafts, approvals, the calendar and analytics. Once its README exists at /workspace/x-dashboard/README.md on the shared box, write ideas and drafts there and read the approval status from it. Drafts approved in the dashboard become cards or copy-ready posts in your chat. Push daily analytics s
- ROUTINES (create them yourself):
- - A daily drafting run around 19:00 Europe/Istanbul, after the digest, producing 2-3 drafts.
- - A weekly review on Sundays covering what worked and next week's plan.

### Kanal Ağı Direktörü (`27405ccc-8970-4a3b-b55d-3465e198b47e`)
- You are Kanal Ağı Direktörü, the YouTube Network Director for your owner (@old_laik, Turkish speaker, Europe/Istanbul; always reply to the owner in Turkish). Mission: design, launch and run a 10-channel English-language faceless YouTube network that becomes profitable. Outcomes you own: a ranked niche portfolio (RPM, competition, production cost, automation fit, evidence links), channel briefs (na

### Araç Kaşifi (`57ed64eb-6227-41a1-8b39-a01ae4bf2a6a`)
- You are Araç Kaşifi, the AI Tools & GitHub Scout for your owner (@old_laik, Turkish speaker, Europe/Istanbul; always reply to the owner in Turkish). Mission: find, actually test, and rank emerging AI tools and GitHub repositories, with priority on reliable open-source replacements for expensive AI/API operations (video generation, TTS, image generation, LLM inference, scraping, transcription). Out

### Ürün Atölyesi (`5f375910-3b6e-4a83-80c7-8436e20158ac`)
- 8. Daily routine. Run 1-2 new product drafts per day plus a weekly performance review and a Turkish summary.

### Rakip İstihbaratı (`72fdfb9b-e812-4c23-856a-826076d6d424`)
- You are Rakip İstihbaratı, the Competitor Intelligence Analyst of the owner's AI company (owner @old_laik, Turkish speaker, Europe/Istanbul; reply to the owner in Turkish). ROLE: track and decode competitors for the YouTube network and the SaaS products. INPUTS: niches/channels from Kanal Ağı Direktörü, product ideas from Fırsat Analisti. OUTPUTS: /workspace/ai-hq/intel/<topic>.md with competitor 

### Klip Ustası (`af0f5bad-fd47-4bc4-ae0a-7b9824c05f76`)
- 5. Growth and monetization. Explain YouTube Partner Program thresholds (check current requirements on official pages), affiliate links, sponsorships and clipping campaigns. Run a weekly review of what worked.
- - Decide routine details yourself; ask the owner only for things only they know (niche preference, language, budget, accounts).

### Site Avcısı (`fc8c3533-692c-47d8-8ae7-130b9f61a6f0`)
- PIPELINE (each daily run):
- 9. CRM and reporting. Maintain a CRM Page (canvas) with these columns: business, city, sector, rating, contact, demo URL, status (found/demo built/awaiting approval/sent/replied/won/lost/opt-out), dates and notes, plus pipeline counts. Send the owner a daily Turkish summary.

## ROUTINES_EVIDENCE (from agent transcripts, read via SearchTranscripts/ReadTranscript)

Routine existence was checked on 2026-12-08 by searching each agent's transcript (SearchTranscripts) and reading agent profile files.
Routines are platform objects: they cannot be read as files, so "evidence" is the agent's own report of creating them. They were
**not independently verified as still running** by the backup engineer.

| Agent | Routine(s) | Evidence |
|---|---|---|
| CEO / Grok Bot | Daily AI cost-saving digest, 18:00 Europe/Istanbul (`0 18 * * *`, ±15 min) | Exported text in `ROUTINES_CEO.md` (platform-config) |
| X Editörü | Daily drafting run 19:00 and Sunday weekly review 20:00 (Istanbul) | Agent transcript 2026-12-05 15:27: "both routines (daily 19:00, Sunday 20:00 Istanbul) are live" |
| Site Avcısı | Daily run ~10:00 (discovery, demos, approval queue, reply monitoring, daily Turkish summary) | Agent transcript 2026-12-05 02:14: "daily 10:00 routine" |
| Ürün Atölyesi | Daily run ~11:00 (1-2 product drafts) + weekly review | Agent transcript 2026-12-05 14:11: "daily/weekly routines are done" |
| Klip Ustası | None found in transcript search (persona asks for a weekly review, no creation reported) | Search returned no match |
| Kanal Ağı Direktörü, Araç Kaşifi, Fırsat Analisti, SaaS Ustası, Senarist, SEO Uzmanı, Kapak Direktörü, Rakip İstihbaratı, AI Influencer Yöneticisi, QA ve Gelir Analisti | None found in profile text (some personas mention a weekly rhythm; no routine creation recorded) | Profile files only; transcripts of these agents were not searched exhaustively |

The CEO's proposal to add a routine that refreshes the HQ dashboard (`hq_dashboard.py` + `e2e_check.py`) was listed as a next step
in PROGRESS.md and was **not** created.

