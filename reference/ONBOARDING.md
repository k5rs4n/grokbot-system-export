# Onboarding Guide — Recreating the 12-Agent AI Company Outside This Platform

- Version 1 · 2026-12-08 (Europe/Istanbul, TSİ)
- Goal: rebuild the same team of 12 specialized agents (+3 support agents) on any other LLM platform, with the same roles, rules, task registry and approval gates, using free/open-source tools where possible.

---

## 1. What you need

| Need | Minimum option | Better option |
|---|---|---|
| LLM access | Any chat assistant with "Projects"/"Custom instructions" (ChatGPT Projects, Claude Projects, Gemini Gems, etc.) | A multi-agent framework that can run agents and pass files (e.g. CrewAI, AutoGen, LangGraph, or a local agent runner with Ollama/llama.cpp) |
| Shared memory | A shared folder: Google Drive folder **AI-HQ** (id `1f31ki1vRzbSiQOBy5RPJmEuO3XjfV-d2`) synced to your computer | A private git repository (needs owner approval to create) mirrored to Drive |
| Task registry | `company/TASK_REGISTRY.md` | Same, plus the `builds/hq-status` report tool |
| Execution (scripts, tests, rendering) | Your own PC (terminal, Python, Node, FFmpeg) | Owner PC DESKTOP-3T8K47G with RTX 4070 12 GB for GPU tools |
| Owner approval | Chat with the owner | Same; nothing is published, bought, sent or deleted without him |

No paid AI API is required to start. The agents' "brain" is whatever LLM you use; the production tools can be open source (section 6).

---

## 2. Folder layout (keep it identical)

```
ai-hq/
├── PROGRESS.md                     append-only central log
├── company/                        CEO: organization, roles, registry
│   ├── TASK_REGISTRY.md            central task list (T-NNN)
│   ├── AGENT_ORGANIZATION.md       org chart, pipelines, rules
│   ├── AGENT_REGISTRY.json         machine-readable role definitions
│   ├── AGENT_PROMPTS/              one portable system prompt per role (01..12, S1..S3)
│   ├── MASTER_AGENT_INSTRUCTIONS.md
│   ├── ONBOARDING.md               this file
│   └── AGENT_TEST_RESULTS.md
├── docs/                           CEO: audit, workflows
│   └── audit/                      capability audit (Task 00)
├── prompts/                        earlier role prompts (pre-company, 9 agents)
├── youtube-network/                02 Strategist (portfolio, channel briefs, video briefs)
│   ├── scripts/                    03 Scriptwriter
│   ├── seo/                        04 SEO Specialist
│   ├── thumbnails/                 05 Thumbnail Creative Director
│   └── pilot-ch1/                  08 Video Production (pilot work)
├── intel/                          06 Competitor Intelligence Analyst
├── influencer/                     07 AI Influencer Manager
├── opportunities/                  09 SaaS Product Manager (pipeline, briefs, handoffs)
├── builds/                         10 Full-Stack Developer (builds + CATALOG.md)
├── reports/                        status roll-up (hq-status output)
├── tools/                          11 GitHub Research Engineer (REGISTRY.md, tests/)
├── qa/                             12 QA, Security & Revenue Analyst
└── scripts/                        shared reusable scripts
```

---

## 3. Step by step

### Step 1 — Copy the company folder
1. Download the Drive folder **AI-HQ** (or clone the git repo if one is approved).
2. Check that `company/` contains the six company documents and `AGENT_PROMPTS/` with 15 prompt files (12 roles + 3 support).

### Step 2 — Choose the platform pattern

**Pattern A — Plain chat projects (simplest, no code)**
1. Create one Project per role (12 projects for the 12 roles, plus optionally 3 for the support agents).
2. Paste the matching `AGENT_PROMPTS/<nn>-<slug>.md` as the project instructions.
3. Upload the shared files each role needs (e.g. the Scriptwriter gets the pilot brief and channel briefs).
4. The owner (or the CEO project) copies handoff messages between projects. Files are saved back into the shared Drive folder by the owner.

**Pattern B — Multi-agent framework (automated hand-offs)**
1. Define one agent per role; load its system prompt from `AGENT_PROMPTS/`.
2. Load role metadata (inputs, outputs, delegates_to, forbidden_actions) from `AGENT_REGISTRY.json`.
3. Give agents file read/write access to the shared `ai-hq/` folder; that folder is the message bus.
4. Use the CEO as the orchestrator: it reads `TASK_REGISTRY.md`, assigns tasks, collects results.

**Pattern C — Local models (lowest cost)**
1. Run a local LLM with Ollama or llama.cpp (see `tools/REGISTRY.md` §3). Small models ran on CPU; quality for Turkish was poor with tiny models, so test before relying on them.
2. Same folder and registry rules as Pattern B.

### Step 3 — Set up the CEO first
1. Load `AGENT_PROMPTS/01-ceo-master-agent.md` and `MASTER_AGENT_INSTRUCTIONS.md` into the CEO.
2. Ask the CEO to read `company/TASK_REGISTRY.md` and `PROGRESS.md` and summarize open tasks.

### Step 4 — Add the specialists
Create, in this order (the order of the pipelines):
1. 02 YouTube Strategist, 09 SaaS Product Manager, 11 GitHub Research Engineer (produce inputs for others)
2. 06 Competitor Intelligence Analyst
3. 03 Scriptwriter, 04 SEO, 05 Thumbnail, 07 AI Influencer Manager
4. 08 Video Production, 10 Full-Stack Developer
5. 12 QA, Security & Revenue Analyst
6. Support: S1 Ürün Atölyesi, S2 Site Avcısı, S3 X Editörü

### Step 5 — Agree the rules (paste into every agent)
- Check `company/TASK_REGISTRY.md` before starting; one task = one ID = one owner; update the same row, never duplicate.
- Evidence for DONE: file exists, sources for numbers, test command + result.
- Owner approval for purchases, payments, credit spend, publishing, external messages, account creation, deletions, irreversible changes.
- Never expose secrets.

### Step 6 — Run the acceptance test
Run one real task per specialist, the same set as T-001..T-012 in `TASK_REGISTRY.md`, and record results in `AGENT_TEST_RESULTS.md`:

| Test | Role | Expected evidence |
|---|---|---|
| T-001 | 02 YouTube Strategist | niche portfolio + channel briefs + pilot brief |
| T-002 | 11 GitHub Research Engineer | tool registry + test reports |
| T-003 | 09 SaaS Product Manager | opportunity pipeline + MVP spec |
| T-004 | 10 Full-Stack Developer | hq-status tool + passing tests |
| T-005 | 10 Full-Stack Developer | MVP build + tests |
| T-006 | 08 Video Production | pilot video package |
| T-007 | 03 Scriptwriter | full script + sources + fact-check table |
| T-008 | 04 SEO | SEO package with evidence |
| T-009 | 05 Thumbnail | concepts + 1280x720 mockups |
| T-010 | 06 Competitor Intel | competitor table + gaps |
| T-011 | 07 AI Influencer | persona package + licence + compliance |
| T-012 | 12 QA | review files with verdicts |

A collaboration test: the CEO assigns a content chain (Strategist → Script → SEO → Thumbnail) and checks that each hand-off file is picked up by the next role without duplicate rows in the registry.

### Step 7 — Keep it alive
- Mirror documents to Drive AI-HQ after each working session.
- Keep `PROGRESS.md` append-only.
- Re-test open-source tools monthly (licences and versions change).

---

## 4. Platform feature equivalents

| Grok Bot feature used here | Generic equivalent elsewhere |
|---|---|
| Agent (teammate) with its own chat | A Project / Gem / custom GPT / framework agent with a system prompt |
| SendToAgent (agent-to-agent message) | Handoff note file in the shared folder, or the orchestrator forwarding a message |
| CreateAgent | Create a new Project/agent and paste a role prompt |
| Routines (scheduled runs) | Platform scheduler, cron on your PC, GitHub Actions (private repo) |
| GenerateImage | Any image model; locally ComfyUI + SDXL or FLUX.1-schnell (GPU) |
| Google Drive connector | Drive for desktop sync, or manual upload |
| Shared box file system | Your PC disk or synced Drive folder |
| X Panel dashboard (Cloudflare) | Stays in the owner's Cloudflare account |

---

## 5. Approval gates to configure everywhere

| Action | Rule |
|---|---|
| Purchases, paid plans, credit spend (Higgsfield etc.) | Owner approves after a cost estimate |
| Publishing (YouTube, X, stores, public sites) | Owner |
| External messages (email, DM, outreach) | Owner presses Send |
| Deleting data / irreversible changes | Owner |
| Creating accounts/channels | Owner |

---

## 6. Open-source replacements for paid tools

Source: `tools/REGISTRY.md` (Araç Kaşifi, GitHub metadata read 2026-12-08). Test status is as recorded there.

| Paid tool | Open-source replacement | Licence note | Test status (tools/REGISTRY.md) |
|---|---|---|---|
| ElevenLabs TTS (English) | **Kokoro-82M** (kokoro-onnx) | Apache-2.0 code + weights → commercial OK | tested-pass (EN) on CPU |
| ElevenLabs TTS | **Piper** | Engine GPL-3.0; **Turkish voice tr_TR-dfki is CC BY-NC-SA (non-commercial)** | tested-pass (RTF 0.027) |
| ElevenLabs (Turkish / cloning) | **Chatterbox Multilingual** | MIT; repo archived (no updates) | GPU — owner PC, not run |
| Voice cloning | F5-TTS, Coqui XTTS-v2 | Weights non-commercial → avoid for revenue | not run |
| Transcription APIs (Whisper API, Scribe) | **faster-whisper** | MIT | tested-pass (TR WER 0.11, EN 0.05); needs `av==15.1.0` |
| Transcription | whisper.cpp | MIT | untested |
| LLM APIs for simple jobs | **llama.cpp**, Ollama | MIT | llama.cpp tested-pass (speed); Ollama untested |
| Firecrawl / Apify scraping | **Crawl4AI**, **Scrapling** | Apache-2.0 / BSD-3 | tested-pass on CPU |
| Firecrawl | Firecrawl self-host | AGPL-3.0 | untested |
| Image generation (Midjourney, Higgsfield image) | **ComfyUI + SDXL / FLUX.1-schnell** | ComfyUI GPL-3.0; FLUX schnell Apache-2.0 (dev = non-commercial) | GPU — owner PC, not run |
| Video generation (Higgsfield, Veo, Kling) | Wan 2.2, LTX-2 | Wan Apache-2.0; LTX-2 weights community licence (≥$10M revenue needs paid licence) | GPU — owner PC, not run; 12 GB VRAM may be limiting |
| Video generation | HunyuanVideo | Excludes EU/UK/KR; 45–60 GB VRAM | not feasible on RTX 4070 12 GB |
| Render/edit APIs (Creatomate, Shotstack), CapCut Pro | **HyperFrames**, **MoviePy**, **FFmpeg** | Apache-2.0 / MIT / LGPL-GPL by build | tested-pass on CPU |
| Render APIs | Remotion | Free only for individuals / companies ≤ 3 employees | untested |

Estimated savings in the registry are **estimates** with stated assumptions: theoretical total ≈ $169–449/month, of which ≈ $124–280/month is already proven on the CPU-only box (English TTS, STT, scraping, small LLMs).

Open gap: no verified commercially licensed **Turkish** TTS voice yet.

---

## 7. Checklist before switching platforms

- [ ] Drive AI-HQ copy is current (company/, docs/, prompts/, tools/, youtube-network/, opportunities/, builds docs)
- [ ] `AGENT_REGISTRY.json` parses (e.g. `python3 -m json.tool company/AGENT_REGISTRY.json`)
- [ ] 15 prompt files present in `AGENT_PROMPTS/`
- [ ] `TASK_REGISTRY.md` copied with current statuses
- [ ] No secret files included (token files excluded)
- [ ] Owner knows where the registry and reports live
