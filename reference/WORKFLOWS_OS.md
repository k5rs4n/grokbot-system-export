# AI-HQ Operating System: Six Workflows

Version 1, 2026-12-08, Europe/Istanbul (TSİ). Owner: @old_laik. Maintained by the CEO (Grok Bot). Extends `docs/WORKFLOWS.md` (delegation protocol, approval gates) and `company/MASTER_AGENT_INSTRUCTIONS.md`. Agent names are those in `company/AGENT_REGISTRY.json`.

## 0. How the OS fits together

| Layer | What it is | Status (checked 2026-12-08) |
|---|---|---|
| Task registry | `company/TASK_REGISTRY.md`, one row per task, status OPEN / IN-PROGRESS / DONE / FAILED / NEEDS-APPROVAL / WAITING | Working, in daily use by 10+ agents |
| Native messaging | An agent sends a message to another agent (SendToAgent on this platform) | VERIFIED today: Fırsat Analisti to SaaS Ustası (MVP spec), Kanal Ağı Direktörü to Klip Ustası and Araç Kaşifi, SEO Uzmanı to Kapak Direktörü, agents to CEO. Messages arrive on a later turn, not live. Message text is not stored on disk |
| File handoffs | `company/handoffs/HO-*.json` records, managed by `company/handoff.py` | Built and unit-tested (18 tests). Audit trail and fallback when messaging is unavailable |
| Shared files | `/workspace/ai-hq/...`. Agents cannot read each other's chats, only files and messages | Working |
| Progress log | `PROGRESS.md`, append-only | Working |
| Dashboard | `builds/hq-dashboard/hq_dashboard.py` produces `reports/DASHBOARD.html` and `reports/dashboard-data.json` | Built and unit-tested. It is a snapshot; nobody regenerates it automatically yet (no routine) |
| QA gate | `qa/*-review.md` by QA ve Gelir Analisti, index in `qa/README.md` | Working, first pass done |

Honest limit: individual hops have been verified. A full chain running unattended from trigger to owner approval has not been demonstrated; see `company/E2E_TEST_RESULTS.md` for what is proven and what is pending.

### 0.1 Rules common to all workflows

1. **Register first, then work (dedup).** Before starting or assigning: search `TASK_REGISTRY.md` for the topic or output path, and run `python3 company/handoff.py list --open`. If a row or open handoff already covers the same workflow, receiver, task and output paths, update it instead of creating another. `handoff.py create` refuses such duplicates (exit code 3). One writer per file: an output path has exactly one owning agent; others send requests, never edit it.
2. **Every handoff has two parts.** A native message that points to files, and a handoff record (`handoff.py create`) so the audit trail survives the platform. The message says only where the files are and what is asked. Message format is in `docs/WORKFLOWS.md` section 3.
3. **Evidence rule.** A step is DONE only when its output file exists at the stated path and the registry row names it. Numbers carry a source or the word ESTIMATE. Tests carry the command and the result.
4. **Quality gate** (every deliverable): output exists and opens, sources cited, estimates labelled, licences checked for any asset or tool, no secrets, no claim of a test that was not run. For code, tests are run and the log path recorded.
5. **Approval gates (owner only):** purchases, payments, paid credits; publishing (YouTube upload, X post, storefront listing, public launch or deploy); sending external messages; creating accounts, channels or remote repositories; deleting data or irreversible changes. Agents prepare and draft; the owner presses the button.
6. **Failure recovery (default):** (a) the agent retries once with a fix and logs it; (b) if it still fails, the registry row becomes `FAILED (reason, log path)` and the handoff becomes `failed`; (c) the CEO decides: reassign, reduce scope, or ask Araç Kaşifi for a tool answer; (d) if the cause is a missing owner decision or credit, the row becomes `NEEDS-APPROVAL`; (e) failed work is never deleted, only superseded with a new row that references the old one.
7. **Docs to update on every step:** the `TASK_REGISTRY.md` row, one `PROGRESS.md` line (append only, `YYYY-MM-DD HH:MM TSİ | Agent | Done / Failed / Next`), the handoff record status, and (CEO, daily or on request) rerun `python3 builds/hq-dashboard/hq_dashboard.py`.
8. **Silence rule:** an agent with no PROGRESS, registry or handoff activity for more than 24 hours is shown as `silent` on the dashboard; the CEO pings it with a message and records the ping in the handoff `history`.

---

## A. YouTube content production

**Trigger:** the owner approves a channel or topic; or the Thursday network review (`docs/WORKFLOWS.md` section 7) adds a video to the production queue; or the CEO assigns a pilot.

**Required inputs:** `youtube-network/channels/NN-slug/CHANNEL.md` (positioning, pillars, brand); an idea row in that channel's `IDEAS.md`, or a pilot brief such as `youtube-network/PILOT_BRIEF_CH1.md`; `NETWORK_SPEC.md` for file layout; free/open-source tool constraints from `tools/REGISTRY.md`.

```mermaid
flowchart TD
  T[Trigger: owner approves topic] --> S1[1 Idea + brief: Kanal Ağı Direktörü]
  S1 --> S2[2 Competitor intel: Rakip İstihbaratı]
  S1 --> S3[3 Research and source notes: Senarist]
  S2 --> S3
  S3 --> S4[4 Script, hook, retention, fact table: Senarist]
  S4 --> G1{Gate 1: fact check}
  G1 -- fail --> S3
  G1 -- pass --> S5[5 SEO package: SEO Uzmanı]
  G1 -- pass --> S6[6 Thumbnails: Kapak Direktörü]
  G1 -- pass --> S7[7 Storyboard and visual prompts: Senarist]
  S5 --> S6
  S7 --> S8[8 Production: Klip Ustası]
  S5 --> G2
  S6 --> G2
  S8 --> G2{Gate 2: QA review}
  G2 -- fail --> S8
  G2 -- pass --> A1[[Owner approval: publish]]
  A1 -- approved --> P[9 Owner uploads; no agent publishes]
  P --> AN[10 Analytics: owner exports Studio data, QA ve Gelir Analisti summarises]
```

| Step | Responsible | Output (path, format) |
|---|---|---|
| 1 Idea and brief | Kanal Ağı Direktörü | `channels/NN-slug/IDEAS.md` row; pilot brief `youtube-network/PILOT_BRIEF_CH1.md` (Markdown) |
| 2 Competitor intel | Rakip İstihbaratı | `channels/NN-slug/COMPETITORS.md` (Markdown with video URLs, views, dates) |
| 3 Research | Senarist | `channels/NN-slug/pilots/Pn-slug/research.md` (source notes and links) |
| 4 Script | Senarist | `.../script.md`; for the first pilot `youtube-network/scripts/ch1/south-sea-bubble.md` and `.narration.txt` |
| 5 SEO | SEO Uzmanı | `.../seo.md` or `youtube-network/seo/<slug>.md` (titles, description, tags, chapters, raw evidence in `seo/raw/`) |
| 6 Thumbnails | Kapak Direktörü | `youtube-network/thumbnails/<slug>/` (concept PNG 1280x720, README, LICENSES.md) |
| 7 Storyboard | Senarist, feasibility check by Klip Ustası | `.../storyboard.md` (scene table, visual prompts, voiceover and editing notes) |
| 8 Production | Klip Ustası | job JSON for GrokStudio, then rendered video; local CPU fallback Piper, faster-whisper, FFmpeg (tested: `tools/tests/`) |
| 9 QA review | QA ve Gelir Analisti | `qa/<item>-review.md` with verdict PASS / PASS-WITH-ISSUES / FAIL |
| 10 Analytics | QA ve Gelir Analisti (data from owner) | KPI rows in `revenue/KPI_DASHBOARD.csv` |

**Quality gates:** Gate 1: every factual claim in the script is in the fact-check table with a source; disputed facts are stated as disputed (for example the South Sea Bubble peak price). Gate 2: licence check on every image, music and voice (no non-commercial voice for monetised use: Piper `tr_TR-dfki` is CC BY-NC-SA); thumbnail text legible at 320x180; SEO chapters re-timed to the final narration; no AI-persona or monetisation policy breach.

**Owner approval checkpoints:** (1) pilot topic and channel names; (2) any paid credit (Higgsfield or other); (3) final video, title and thumbnail pick before upload; (4) the upload itself and any community post. Nothing is published by an agent.

**Failure recovery:** fact check fails: back to step 3, Senarist adds the source or removes the claim. Image source blocked (Wikimedia Commons returned HTTP 429): use already cached files, retry later, or ask Araç Kaşifi (this question is open as `HO-20261208-03`). GPU needed but the owner PC is offline: render the CPU fallback (slideshow, Piper English) and mark the video `DRAFT-CPU`. Production tool fails: Klip Ustası logs it, CEO asks Araç Kaşifi for an alternative.

**Dedup rule:** one pilot folder per `<channel>/<slug>`; a topic that appears in `IDEAS.md` of two channels is produced once, in the channel with the higher fit, and cross-referenced. Before step 1 grep `IDEAS.md` and `NICHE_PORTFOLIO.md` for the topic.

**Docs to update:** `TASK_REGISTRY.md` row per pilot, `PROGRESS.md`, handoff records, the channel's `CHANNEL.md` status line, `qa/README.md` index.

---

## B. AI influencer content production

**Trigger:** the owner approves a persona (the draft `influencer/juno-parallax/` is waiting for approval) and the channel it fronts; then the content plan's next dated slot.

**Required inputs:** `influencer/<persona>/persona_bible.md`, `voice_plan.md`, `content_plan_30d.md`, `compliance_checklist.md`, `reference/prompts.md` (fixed character block); the matching script from workflow A step 4; tool licences from `tools/REGISTRY.md`.

```mermaid
flowchart TD
  T[Trigger: persona approved by owner] --> B1[1 Pick slot from content plan: AI Influencer Yöneticisi]
  B1 --> B2[2 Script with persona voice and disclosure line: Senarist]
  B2 --> G1{Gate 1: compliance checklist}
  G1 -- fail --> B2
  G1 -- pass --> B3[3 Visual and voice generation: Klip Ustası]
  B3 --> G2{Gate 2: identity consistency and licence}
  G2 -- fail --> B3
  G2 -- pass --> B4[4 SEO and thumbnail: SEO Uzmanı, Kapak Direktörü]
  B4 --> B5[5 QA review: QA ve Gelir Analisti]
  B5 --> A1[[Owner approval: publish and any brand deal]]
```

| Step | Responsible | Output |
|---|---|---|
| 1 Slot choice | AI Influencer Yöneticisi | `influencer/<persona>/queue/<date>-<slug>.md` (brief with disclosure code D1/D2/D3) |
| 2 Script | Senarist | script file in the video's pilot folder; includes the mandatory AI-disclosure sentence |
| 3 Generate | Klip Ustası | images or video from the character block; voice with Kokoro (English, CPU) or an owner-PC model; job JSON for GrokStudio when GPU is needed |
| 4 Packaging | SEO Uzmanı, Kapak Direktörü | seo and thumbnail files as in workflow A |
| 5 QA | QA ve Gelir Analisti | `qa/<persona>-<slug>-review.md` |

**Quality gates:** disclosure on screen, in voice and in the description plus the platform's altered-content toggle (`compliance_checklist.md`); persona never claims to be human or to have used a product it did not test; reference images match `reference/` within the character block; every voice and model licence is commercial-safe; no sponsor claim without a disclosed commercial relationship.

**Owner approval checkpoints:** persona approval; account creation on any platform; each publish; any brand partnership or outreach message (workflow F lists candidates, nothing is contacted).

**Failure recovery:** identity drift in generated images: regenerate with the fixed character block, keep the reference sheet in the prompt; if the GPU PC is offline, publish nothing and queue the job; voice quality poor: fall back to the next voice in `voice_plan.md`. Failed generations are logged in the queue file, never silently retried more than once.

**Dedup rule:** one queue file per `<date>-<slug>`; the AI Influencer Yöneticisi owns `influencer/`, nobody else edits it. A script already used in workflow A is adapted, not rewritten: reference its path in the queue file.

**Docs to update:** `TASK_REGISTRY.md` (T-011 style rows), `PROGRESS.md`, handoff records, `content_plan_30d.md` status column.

---

## C. SaaS product development

**Trigger:** workflow E hands over a top-ranked idea with an MVP spec file; the owner has approved building (build and test on the box and the free tier are allowed; public launch is not).

**Required inputs:** `opportunities/handoffs/<slug>-mvp-spec.md` (user story, endpoints, data model, acceptance criteria), `opportunities/briefs/<slug>.md`, free-tier limits (Cloudflare Workers, D1, KV, Workers AI), `builds/CATALOG.md`.

```mermaid
flowchart TD
  T[Trigger: MVP spec handoff from workflow E] --> C1[1 Accept and register task: SaaS Ustası]
  C1 --> C2[2 Spike: measure free-tier limits: SaaS Ustası]
  C2 --> C3[3 Build and unit tests in builds/slug: SaaS Ustası]
  C3 --> G1{Gate 1: tests and typecheck pass}
  G1 -- fail --> C3
  G1 -- pass --> C4[4 QA review: code, security, SSRF, secrets: QA ve Gelir Analisti]
  C4 --> G2{Gate 2: no Critical or High}
  G2 -- fail --> C3
  G2 -- pass --> C5[5 Staging deploy and live acceptance: SaaS Ustası]
  C5 --> A1[[Owner approval: public launch, domain, payments]]
  A1 --> C6[6 Catalog and docs: SaaS Ustası]
```

| Step | Responsible | Output |
|---|---|---|
| 1 Accept | SaaS Ustası | handoff status `accepted`; registry row (for example T-005) |
| 2 Spike | SaaS Ustası | measurements file in `builds/<slug>/docs/` (CPU time, rows, Neurons); unmeasured limits stay labelled unmeasured |
| 3 Build | SaaS Ustası | `builds/<slug>/` with `README.md` (commands, dependencies), `src/`, `test/`, `package.json`, `wrangler.jsonc` |
| 4 QA | QA ve Gelir Analisti | `qa/<slug>-review.md` (tests reproduced, findings with severity) |
| 5 Staging | SaaS Ustası | `builds/<slug>/deploy/` logs and acceptance script output. Deploying means a live worker, so it needs the owner's approval first |
| 6 Catalog | SaaS Ustası | row in `builds/CATALOG.md` |

**Quality gates:** all tests pass and the command is recorded; typecheck and dependency audit run; SSRF and input handling reviewed by QA; no secrets in the repo (tokens only in worker secrets, never printed); free-tier arithmetic stated with the measured or unmeasured label; README lets a stranger run it.

**Owner approval checkpoints:** (1) starting a build that creates cloud resources (D1, KV, Workers); (2) deploying or changing any live Worker (existing deployed workers are never modified without approval); (3) public launch, custom domain, pricing page, payment provider (Türkiye payout path is unresolved, see `revenue/PAYMENTS_TR.md`); (4) creating a GitHub repository.

**Failure recovery:** tests fail: fix and rerun once, otherwise `FAILED` with the log; free-tier limit exceeded in the spike: report to Fırsat Analisti to re-score the idea, SaaS Ustası takes the next idea; deploy fails or acceptance fails: roll back to the previous version (never delete), record in the handoff `history`; QA finds a High: block staging until fixed.

**Dedup rule:** one folder per slug under `builds/`; before building, check `builds/CATALOG.md`, `builds/` and open handoffs for the slug. Ideas with overlapping scope (QA noted overlap between ideas 3, 4 and 6 in the pipeline) are merged into one build.

**Docs to update:** `builds/CATALOG.md`, the build README, `TASK_REGISTRY.md`, `PROGRESS.md`, handoff record, `qa/README.md`.

---

## D. GitHub discovery and installation

**Trigger:** a weekly tool scan (Tuesday, `docs/WORKFLOWS.md`); or any agent asks a tool question (for example the asset-sourcing question in `HO-20261208-03`); or a paid operation is identified that an open-source tool might replace.

**Required inputs:** the question or the paid service to replace; hardware constraints (box: 8 vCPU, no GPU; owner PC: RTX 4070 12 GB, currently offline); licence rules (commercial use needed for monetised work); the current `tools/REGISTRY.md`.

```mermaid
flowchart TD
  T[Trigger: weekly scan or tool question] --> D1[1 Discover candidates: Araç Kaşifi]
  D1 --> D2[2 Read metadata and licence from GitHub: Araç Kaşifi]
  D2 --> G1{Gate 1: licence OK for commercial use?}
  G1 -- no --> R[Record as red flag in REGISTRY]
  G1 -- yes --> D3[3 Install in isolated env under tools/envs: Araç Kaşifi]
  D3 --> D4[4 Run test on box and save log: Araç Kaşifi]
  D4 --> G2{Gate 2: test passed}
  G2 -- needs GPU --> W[Mark GPU, owner PC, not run]
  G2 -- fail --> F[Mark tested-fail with reason]
  G2 -- pass --> D5[5 Update REGISTRY and install guide: Araç Kaşifi]
  D5 --> D6[6 QA reproduction: QA ve Gelir Analisti]
  D6 --> D7[7 Answer requester via message and handoff: Araç Kaşifi]
```

| Step | Responsible | Output |
|---|---|---|
| 1 Discover | Araç Kaşifi | `tools/discovery/repos.txt`, raw data in `tools/discovery/raw/` |
| 2 Metadata | Araç Kaşifi | stars, last push and licence read from the GitHub API; `tools/tests/github-meta-<date>.json` |
| 3 Install | Araç Kaşifi | isolated virtualenv under `tools/envs/` (not copied to Drive); guide in `tools/discovery/INSTALLATION_GUIDES/` |
| 4 Test | Araç Kaşifi | `tools/tests/<tool>-<date>.md` plus script and log (RTF, WER, memory) |
| 5 Registry | Araç Kaşifi | row in `tools/REGISTRY.md` (licence, Replaces, Est. cost saved, Hardware need, Test status, Evidence) |
| 6 QA reproduction | QA ve Gelir Analisti | `qa/tool-claims-review.md` (claims re-run on a copy) |
| 7 Answer | Araç Kaşifi | message to the requester and a handoff record with the registry row as evidence |

**Quality gates:** licence read from the repo, with red flags written down (non-commercial weights, AGPL, usage-based licences); a tool counts as tested only with a script and a log; GPU-only tools are labelled not run; cost savings are labelled ESTIMATE with assumptions; QA reproduces at least the headline numbers.

**Owner approval checkpoints:** installing anything paid or with a paid API key; running a tool that sends owner data to a third party; downloading models above a size the owner set (large models, GPU work on the owner PC); creating a GitHub repository or fork under the owner account (the connected account is `k5rs4n`; remote writes need approval). Reading GitHub is allowed.

**Failure recovery:** install fails (version conflict): pin the dependency, note the pin in the guide (example: `av==15.1.0` for faster-whisper); test not reproducible by QA: Araç Kaşifi reruns with the QA settings and publishes both results (example: `cpu_threads=1` versus 8 on a loaded box); rate limit or blocked site: use the API connector, retry later, never bypass.

**Dedup rule:** `tools/REGISTRY.md` is the single list; check it by name and by the paid service it replaces before discovering. A question already answered is answered with the row link. Duplicate tool names (for example `llama` and `llamacpp`) are one entry.

**Docs to update:** `tools/REGISTRY.md`, `tools/tests/`, installation guide, `TASK_REGISTRY.md`, `PROGRESS.md`, handoff, `qa/README.md`.

---

## E. Business opportunity research

**Trigger:** the Wednesday opportunity refresh; or the owner or CEO names a market or constraint; or workflow F shows a weak KPI and asks for a new idea.

**Required inputs:** constraints (free tier, owner time, Türkiye payments), existing `opportunities/PIPELINE.md`, `intel/` research, the free-tier limits, `revenue/` data.

```mermaid
flowchart TD
  T[Trigger: weekly refresh or owner request] --> E1[1 Market scan with sources: Fırsat Analisti]
  E1 --> E2[2 Score ideas on the 6-point scale: Fırsat Analisti]
  E2 --> G1{Gate 1: demand evidence and free-tier fit stated}
  G1 -- fail --> E1
  G1 -- pass --> E3[3 Briefs for top 3: Fırsat Analisti]
  E3 --> E4[4 QA review of claims: QA ve Gelir Analisti]
  E4 --> A1[[Owner decision: which idea to build]]
  A1 --> E5[5 MVP spec handoff to SaaS Ustası, Ürün Atölyesi, Site Avcısı or Kanal Ağı Direktörü]
  E5 --> C[Workflow C]
```

| Step | Responsible | Output |
|---|---|---|
| 1 Scan | Fırsat Analisti | `intel/*.md` and `intel/raw/` (links, fetch logs) |
| 2 Score | Fırsat Analisti | `opportunities/PIPELINE.md` (ranking table plus idea cards, score /30) |
| 3 Briefs | Fırsat Analisti | `opportunities/briefs/<slug>.md` |
| 4 QA | QA ve Gelir Analisti | `qa/opportunity-pipeline-review.md` |
| 5 Handoff | Fırsat Analisti | `opportunities/handoffs/<slug>-mvp-spec.md`, handoff record, message to the builder |

**Quality gates:** each idea has demand evidence (links that were opened, failures such as HTTP 403 stated), competitor prices are labelled as competitor marketing until validated, the score arithmetic adds up (QA re-checked 23, 21, 21), free-tier fit is stated with the measured or unmeasured label, revenue figures are labelled PROJECTION.

**Owner approval checkpoints:** choosing the idea to build; any pre-sale test, landing page publication, or outreach (nothing is sent without approval); any payment setup.

**Failure recovery:** source blocked: cite the search result instead and mark UNVERIFIED; two ideas tie: apply the tiebreak rule written in the pipeline and record it; a spec turns out infeasible in workflow C: the idea is re-scored and the builder takes the next one.

**Dedup rule:** the slug is the key. A new idea is compared with the ten existing slugs and with `builds/CATALOG.md` before scoring; overlaps are merged into the existing card with a note.

**Docs to update:** `opportunities/PIPELINE.md`, briefs, handoff record, `TASK_REGISTRY.md`, `PROGRESS.md`, `qa/README.md`.

---

## F. Revenue analytics

**Trigger:** every Monday for the weekly KPI refresh; the owner asks for a revenue view; any `DONE` of a revenue-relevant task; a new cost appears.

**Required inputs:** `revenue/KPI_DASHBOARD.csv`, `revenue/PAYMENTS_TR.md`, `revenue/research/` (sponsor and affiliate research), `qa/REVENUE.md`, real data supplied by the owner (YouTube Studio exports, payment dashboards, hosting invoices). Without real data the numbers stay projections.

```mermaid
flowchart TD
  T[Trigger: Monday KPI refresh] --> F1[1 Collect actuals: QA ve Gelir Analisti]
  F1 --> G1{Gate 1: every number has a source or label}
  G1 -- fail --> F1
  G1 -- pass --> F2[2 Update KPI table and cost table: QA ve Gelir Analisti]
  F2 --> F3[3 Compare with 90-day roadmap: Fırsat Analisti]
  F3 --> F4[4 Regenerate dashboard: CEO]
  F4 --> A1[[Owner report and decisions]]
  A1 --> E[Weak KPI feeds workflow E; strong KPI feeds A, B or C]
```

| Step | Responsible | Output |
|---|---|---|
| 1 Collect | QA ve Gelir Analisti | raw exports in `revenue/data/` (owner-supplied; no credentials stored) |
| 2 Update | QA ve Gelir Analisti | `revenue/KPI_DASHBOARD.csv`, `qa/REVENUE.md` (costs, pricing, break-even; each figure marked ACTUAL or ESTIMATE) |
| 3 Compare | Fırsat Analisti | `revenue/` roadmap comparison note |
| 4 Dashboard | CEO | `reports/DASHBOARD.html` and the dashboard Page (cost panel) |
| 5 Owner report | CEO | short report with decisions needed |

**Quality gates:** ACTUAL numbers come only from owner data or invoices; ESTIMATE numbers state their assumptions; no guaranteed-income language; costs include the free-tier ceilings that would turn into paid plans; the Türkiye payout path is flagged until resolved.

**Owner approval checkpoints:** any spend (plans, credits, domains), pricing publication, contacting sponsors or affiliates, tax or legal decisions (owner and an accountant).

**Failure recovery:** no owner data: the report says `NO DATA` and keeps projections labelled PROJECTION; inconsistent numbers: QA flags them and the CEO asks the owner for the source; dashboard parse error: rerun `hq_dashboard.py`, notes appear in the dashboard `Notes` line.

**Dedup rule:** one KPI row per week and metric; QA ve Gelir Analisti is the only writer of `KPI_DASHBOARD.csv`.

**Docs to update:** `revenue/KPI_DASHBOARD.csv`, `qa/REVENUE.md`, `TASK_REGISTRY.md`, `PROGRESS.md`, dashboard snapshot.

---

## 1. Handoff record cheat sheet

```
python3 company/handoff.py create --workflow C --from "Fırsat Analisti" --to "SaaS Ustası" --task-id T-005 \
    --input opportunities/handoffs/<slug>-mvp-spec.md --output builds/<slug>/ --status sent --channel native-message+file
python3 company/handoff.py list --open
python3 company/handoff.py update HO-YYYYMMDD-NN --status completed --evidence builds/<slug>/README.md
python3 company/handoff.py validate
```

Statuses: `created`, `sent`, `accepted`, `in_progress`, `completed`, `failed`, `blocked`, `cancelled`. `completed` requires evidence. Completed and cancelled records are final unless `--force` is used.

## 2. Known gaps in this OS (2026-12-08)

- No routine regenerates the dashboard or validates handoffs; both are manual until a routine is created (the CEO proposes one at 21:00 daily).
- Agents do not yet write handoff records themselves; the CEO backfills them. Until agents adopt `handoff.py`, the audit trail is incomplete.
- Message content is not stored; only pointed-to files are evidence.
- Support agents (Site Avcısı, Ürün Atölyesi, X Editörü) work outside `/workspace/ai-hq`; the dashboard sees them only through file timestamps and the known-items list.
