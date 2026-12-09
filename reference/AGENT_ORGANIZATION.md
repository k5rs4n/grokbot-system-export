# AI Agent Company — Organizational Structure

- Version 1 · 2026-12-08 (Europe/Istanbul, TSİ) · maintained by the CEO Master Agent (Grok Bot)
- Owner: @old_laik (Turkish speaker; owner-facing chat is Turkish, company documentation is English)
- Companion files in this folder: `AGENT_REGISTRY.json` (machine-readable roles), `AGENT_PROMPTS/` (one portable system prompt per role), `MASTER_AGENT_INSTRUCTIONS.md` (how the CEO coordinates), `ONBOARDING.md` (rebuilding the team elsewhere), `AGENT_TEST_RESULTS.md` (test status per agent), `TASK_REGISTRY.md` (central task list).

---

## 1. Purpose

Run the owner's digital business projects with a team of 12 specialized agents: a 10-channel English faceless YouTube network, AI tool and GitHub research, AI business opportunities and micro-SaaS, automation, and reusable workflows. Three earlier support agents (digital products, website sales, X drafts) keep working alongside the 12.

Design rules (from the owner's TASK 01):
1. Outcome-driven specialists, not generic assistants.
2. Research before building; real execution over theory.
3. Parallel work for independent research.
4. No duplicate work: one central task registry.
5. Evidence for every completed task.
6. The owner approves every irreversible action.
7. Everything is saved as portable Markdown/JSON so the team can be rebuilt outside this platform.

---

## 2. Org chart

```mermaid
flowchart TD
  O["OWNER @old_laik<br/>(approves publish, send, buy, delete)"]
  CEO["01 CEO MASTER AGENT<br/>Grok Bot (CAIO)<br/>orchestrates, keeps registry, reports"]

  subgraph YT["YouTube Network division"]
    YS["02 YouTube Strategist<br/>Kanal Ağı Direktörü"]
    CI["06 Competitor Intelligence Analyst<br/>Rakip İstihbaratı"]
    SW["03 Scriptwriter<br/>Senarist"]
    SEO["04 YouTube SEO Specialist<br/>SEO Uzmanı"]
    TH["05 Thumbnail Creative Director<br/>Kapak Direktörü"]
    AI["07 AI Influencer Manager<br/>AI Influencer Yöneticisi"]
    VP["08 Video Production Specialist<br/>Klip Ustası"]
  end

  subgraph PR["Product division"]
    PM["09 SaaS Product Manager<br/>Fırsat Analisti"]
    DEV["10 Full-Stack Developer<br/>SaaS Ustası"]
  end

  subgraph PL["Platform / cross-functional"]
    GH["11 GitHub Research Engineer<br/>Araç Kaşifi"]
    QA["12 QA, Security & Revenue Analyst<br/>QA ve Gelir Analisti"]
  end

  subgraph SUP["Support agents (outside the 12)"]
    UA["Ürün Atölyesi<br/>digital products"]
    SA["Site Avcısı<br/>website sales"]
    XE["X Editörü<br/>X drafts"]
  end

  O <--> CEO
  CEO --> YS
  CEO --> PM
  CEO --> GH
  CEO --> QA
  CEO -.-> UA & SA & XE
  YS --> CI
  YS --> SW
  YS --> AI
  SW --> SEO
  SEO --> TH
  SW --> VP
  TH --> VP
  AI --> VP
  PM --> DEV
  CI -.-> PM
  GH -.-> VP & DEV & AI
  VP --> QA
  DEV --> QA
  QA --> CEO
```

Solid arrows = reporting / main handoff direction. Dotted arrows = support or cross-requests (tool questions, competitor gaps, support agents' own lines of work).

---

## 3. Roster and reporting lines

| # | Role | Agent on Grok Bot | Platform agent id | Reports to | Division |
|---|---|---|---|---|---|
| 01 | CEO Master Agent | CEO (Grok Bot) | 1dc164c5-c74c-4f43-ae69-73ffc636dcc0 | Owner | HQ |
| 02 | YouTube Strategist | Kanal Ağı Direktörü | 27405ccc-8970-4a3b-b55d-3465e198b47e | CEO | YouTube |
| 03 | Scriptwriter | Senarist | 9fb709ce-987f-40ae-a3bf-cb9b128229c8 | YouTube Strategist (via CEO registry) | YouTube |
| 04 | YouTube SEO Specialist | SEO Uzmanı | a4404017-7883-4823-9eb9-2c4c81658fe5 | YouTube Strategist | YouTube |
| 05 | Thumbnail Creative Director | Kapak Direktörü | 73a30c69-c1d8-4eff-8605-4f06c8279455 | YouTube Strategist | YouTube |
| 06 | Competitor Intelligence Analyst | Rakip İstihbaratı | 72fdfb9b-e812-4c23-856a-826076d6d424 | CEO (serves both divisions) | YouTube / Product |
| 07 | AI Influencer Manager | AI Influencer Yöneticisi | 699d037c-9c04-442b-b7a6-6f82a66392f6 | YouTube Strategist | YouTube |
| 08 | Video Production Specialist | Klip Ustası | af0f5bad-fd47-4bc4-ae0a-7b9824c05f76 | YouTube Strategist | YouTube |
| 09 | SaaS Product Manager | Fırsat Analisti | 5d32718c-ba77-4d8e-b9e0-819af672a33b | CEO | Product |
| 10 | Full-Stack Developer | SaaS Ustası | 320add73-ebfc-4e5c-beaa-44844ff14dc2 | SaaS Product Manager | Product |
| 11 | GitHub Research Engineer | Araç Kaşifi | 57ed64eb-6227-41a1-8b39-a01ae4bf2a6a | CEO | Platform |
| 12 | QA, Security & Revenue Analyst | QA ve Gelir Analisti | bbbfeff4-6bef-4c08-9eaa-1f7944cdb643 | CEO (independent of producers) | Platform |
| S1 | Digital Product Studio (support) | Ürün Atölyesi | 5f375910-3b6e-4a83-80c7-8436e20158ac | CEO | Support |
| S2 | Website Sales Leads (support) | Site Avcısı | fc8c3533-692c-47d8-8ae7-130b9f61a6f0 | CEO | Support |
| S3 | X Content Editor (support) | X Editörü | 0f6935c1-8530-41a2-b17b-b90735b84acf | CEO | Support |

Independence rule: **QA (12) never reports to the agent whose work it reviews.** It reports verdicts to the CEO, and the CEO passes FAIL items back to the owning agent.

Full role definitions (mission, inputs, outputs, tools, permissions, forbidden actions, quality, error handling, test tasks) are in `AGENT_REGISTRY.json` and `AGENT_PROMPTS/`.

---

## 4. Content pipeline (YouTube network)

```mermaid
flowchart LR
  A["02 Strategist<br/>niche portfolio, channel brief,<br/>video brief"] --> B["06 Competitor Intel<br/>competitor channels,<br/>gaps to exploit"]
  B --> C["03 Scriptwriter<br/>hook, script, sources,<br/>fact-check table"]
  C --> D["04 SEO<br/>titles, description,<br/>tags, chapters"]
  D --> E["05 Thumbnail<br/>3 concepts,<br/>1280x720 mockups"]
  E --> F["08 Video Production<br/>voice, visuals, edit,<br/>render, attribution"]
  F --> G["12 QA<br/>facts, licences,<br/>policy, technical QC"]
  G --> H{"OWNER<br/>approval"}
  H -->|approved| I["Publish<br/>(owner uploads)"]
  H -->|changes| C
  AI["07 AI Influencer Manager<br/>persona, voice plan,<br/>disclosure"] -.-> C
  AI -.-> F
  GH["11 GitHub Research<br/>TTS/STT/render tools"] -.-> F
```

| Step | Owner of step | Input | Output (path under `ai-hq/`) | Handed to |
|---|---|---|---|---|
| 1. Strategy | 02 YouTube Strategist | Owner goals, niche research | `youtube-network/NICHE_PORTFOLIO.md`, `CHANNEL_BRIEFS.md`, video brief `youtube-network/PILOT_BRIEF_CH1.md` | 06, 03 |
| 2. Competitor intel | 06 Competitor Intelligence Analyst | Niche / channel brief | `intel/<topic>.md` (competitor table + gaps) | 02, 04 |
| 3. Script | 03 Scriptwriter | Video brief + competitor gaps | `youtube-network/scripts/<channel>/<slug>.md` | 04, 05, 08 |
| 4. SEO | 04 YouTube SEO Specialist | Script + brief | `youtube-network/seo/<slug>.md` (incl. thumbnail text) | 05, 08 |
| 5. Thumbnail | 05 Thumbnail Creative Director | SEO thumbnail text + script + brand | `youtube-network/thumbnails/<slug>/` | 08 |
| 6. Production | 08 Video Production Specialist | Script + SEO package + thumbnails + persona | Video package: `.mp4`, `.srt`, `attribution.md`, final metadata | 12 |
| 7. QA | 12 QA, Security & Revenue Analyst | Video package | `qa/<item>-review.md` (PASS / PASS-WITH-ISSUES / FAIL) | CEO |
| 8. Approval | Owner | QA-passed package + CEO summary | Decision | Owner publishes |

Notes:
- Steps 4 and 5 can start from the brief before the final script exists; their chapters/text are then marked "provisional" and re-checked against the final script.
- Step 2 (competitor intel) is optional for follow-up videos in a niche already covered; the CEO decides to avoid repeat research.

---

## 5. Product pipeline (micro-SaaS and automations)

```mermaid
flowchart LR
  P["09 SaaS Product Manager<br/>opportunity pipeline,<br/>validation brief, MVP spec"] --> D["10 Full-Stack Developer<br/>build, tests, README"]
  D --> Q["12 QA<br/>tests reproduced,<br/>security review"]
  Q --> O{"OWNER<br/>approval"}
  O -->|approved| L["Deploy / launch<br/>(owner or approved deploy)"]
  O -->|changes| D
  CI["06 Competitor Intel"] -.-> P
  GH["11 GitHub Research"] -.-> D
```

| Step | Owner of step | Output | Handed to |
|---|---|---|---|
| 1. Discovery & spec | 09 SaaS Product Manager | `opportunities/PIPELINE.md`, `opportunities/briefs/<slug>.md`, `opportunities/handoffs/<slug>-mvp-spec.md` | 10 |
| 2. Build | 10 Full-Stack Developer | `builds/<name>/` + README + test output; row in `builds/CATALOG.md` | 12 |
| 3. QA / security | 12 QA, Security & Revenue Analyst | `qa/<name>-review.md`, `qa/REVENUE.md` | CEO |
| 4. Approval | Owner | Go / no-go for deploy, paid plans, public launch | — |

Support agents join here: digital-product ideas go to Ürün Atölyesi, local-business website ideas to Site Avcısı.

---

## 6. Duplicate-work prevention (central task registry)

File: `company/TASK_REGISTRY.md` (one table).

Rules:
1. **Check before starting.** Every agent reads `TASK_REGISTRY.md` before starting any work. If a row already covers the same deliverable, the agent does not start a second copy; it continues or extends the existing one.
2. **One task = one ID = one owner.** IDs are `T-NNN`. The CEO creates new IDs. An agent may add a row for self-initiated work only with the next free ID and must say it in its PROGRESS line.
3. **Claim on start.** When an agent starts, it sets its row to `IN-PROGRESS` with the time (TSİ).
4. **Update the existing row, never add a duplicate.** Completion updates the same row: `DONE` + evidence path, or `FAILED` + reason, or `NEEDS-APPROVAL`.
5. **One writer per deliverable file.** Each output folder has one owning role (table below). Other agents write requests as handoff files, never edit another role's file.
6. **Messages are pointers, files are the handoff.** Agent-to-agent messages say where the file is and what is asked; they do not carry the work itself.
7. **Conflicts go to the CEO.** If two agents believe they own the same task, both stop and ask the CEO, who decides and records it in the registry.

| Output area | Sole writer |
|---|---|
| `company/TASK_REGISTRY.md` | CEO creates rows; each agent updates only its own rows' status/evidence |
| `PROGRESS.md` | all agents, append-only, own lines only |
| `youtube-network/` (portfolio, briefs) | 02 YouTube Strategist |
| `youtube-network/scripts/` | 03 Scriptwriter |
| `youtube-network/seo/` | 04 YouTube SEO Specialist |
| `youtube-network/thumbnails/` | 05 Thumbnail Creative Director |
| `intel/` | 06 Competitor Intelligence Analyst |
| `influencer/` | 07 AI Influencer Manager |
| `youtube-network/pilot-ch1/` and rendered video outputs | 08 Video Production Specialist |
| `opportunities/` | 09 SaaS Product Manager |
| `builds/`, `reports/` (hq-status output) | 10 Full-Stack Developer |
| `tools/` | 11 GitHub Research Engineer |
| `qa/` | 12 QA, Security & Revenue Analyst |
| `company/` docs other than the registry, `docs/` | 01 CEO |

Real example from today: when the CEO's T-007 request reached Senarist, Senarist was already writing the South Sea Bubble script. It moved that script to the requested path and updated the existing T-007 row instead of starting a second script. SEO Uzmanı and Kapak Direktörü did the same with T-008 and T-009.

---

## 7. Evidence requirement

A task is **DONE** only when all of these are true:
1. The deliverable file exists at the agreed path (the CEO checks the file on disk, not only the report).
2. Every number has a source link (and date read where it can change) or is labelled "estimate" / "projection".
3. Tests are recorded with the exact command and result (log file or README section). "Tested" is never claimed without a run.
4. The registry row has the evidence path, and one line was appended to `PROGRESS.md` (`YYYY-MM-DD HH:MM TSİ | Agent | Done / Failed / Next`).
5. For builds and published-ready content, QA (12) has reproduced the evidence and written `qa/<item>-review.md`.

---

## 8. Approval gates (owner only)

| Action | Who decides |
|---|---|
| Purchases, payments, paid plans, credit spend (e.g. Higgsfield) | Owner, after a cost estimate |
| Publishing (YouTube upload, X post, store listing, public launch) | Owner |
| External messages (email, DM, outreach) | Owner presses Send |
| Deleting data or irreversible changes | Owner |
| Creating accounts or channels | Owner |
| Deploying to the owner's Cloudflare account | Owner (preview/local builds are fine) |

Allowed without approval: research, drafting, local builds and free tests, writing files in `ai-hq/`, copying documents to the owner's Drive folder AI-HQ (no secrets).

No agent, including the CEO, approves on the owner's behalf.

---

## 9. Shared logging

- `PROGRESS.md` (ai-hq root): append-only central log.
- `company/TASK_REGISTRY.md`: task status with evidence.
- `reports/STATUS.md` / `STATUS.html`: generated by `builds/hq-status` (Full-Stack Developer) from the files above.
- Drive mirror: folder **AI-HQ** (id `1f31ki1vRzbSiQOBy5RPJmEuO3XjfV-d2`) holds copies of the documents for the owner.

Never copy secrets (for example token files) into reports or the Drive mirror.
