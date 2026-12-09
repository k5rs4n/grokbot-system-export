# Architecture — @old_laik's Grok Bot multi-agent system

Snapshot date: 2026-12-09 (Europe/Istanbul, TSİ). Source: live agent profiles on the box, `AI-BUSINESS-ECOSYSTEM/01_AGENTS/AGENT_ORGANIZATION.md`, agent transcripts, project READMEs.

## 1. Org chart (who reports to whom)

The **CEO** (main Grok Bot) is the hub. The owner talks mostly to the CEO; specialists talk to the owner in their own chats (always Turkish) and to each other via agent messages (`SendToAgent`), with files as the real handoff.

```mermaid
flowchart TD
  O["OWNER @old_laik<br/>(only approver: publish, send, buy, delete, accounts, deploys)"]
  CEO["CEO / main Grok Bot (CAIO)<br/>orchestrates · TASK_REGISTRY · digest 18:00 · Onay Paneli"]

  subgraph YT["YouTube Network division"]
    KAD["Kanal Ağı Direktörü<br/>YouTube Strategist"]
    RI["Rakip İstihbaratı<br/>Competitor Intel"]
    SEN["Senarist<br/>Scriptwriter"]
    SEO["SEO Uzmanı"]
    KAP["Kapak Direktörü<br/>Thumbnails"]
    AIY["AI Influencer Yöneticisi"]
    KLIP["Klip Ustası<br/>Video Production"]
  end
  subgraph PR["Product division"]
    FA["Fırsat Analisti<br/>SaaS PM / Opportunities"]
    SU["SaaS Ustası<br/>Full-Stack Dev"]
  end
  subgraph PL["Platform"]
    AK["Araç Kaşifi<br/>GitHub / AI tools"]
    QA["QA ve Gelir Analisti<br/>QA · Security · Revenue"]
  end
  subgraph SUP["Support businesses"]
    UA["Ürün Atölyesi<br/>digital products"]
    SA["Site Avcısı<br/>website sales leads"]
    XE["X Editörü<br/>X drafts (this export's author)"]
  end

  O <--> CEO
  CEO --> KAD & FA & AK & QA
  CEO -.-> UA & SA & XE
  KAD --> RI & SEN & AIY
  SEN --> SEO --> KAP --> KLIP
  SEN --> KLIP
  AIY --> KLIP
  FA --> SU
  RI -.-> FA
  AK -.-> KLIP & SU & AIY
  KLIP --> QA
  SU --> QA
  QA --> CEO
  UA -.->|approval cards| O
  SA -.->|email approval cards| O
  XE -.->|copy-ready drafts| O
```

Solid = reporting / main handoff; dotted = support, cross-requests, or direct owner approval lines. QA never reports to the agent whose work it reviews.

## 2. X account data flow (AI for less)

```mermaid
flowchart LR
  SRC["Sources: owner's X timeline, curated accounts,<br/>official pricing/docs pages, GitHub"] --> DIG
  DIG["CEO routine 18:00<br/>'YZ maliyet tasarrufu paneli' canvas<br/>(OFFERS / REPOS / CONTENT / SOURCES)"] --> XE
  DIG --> WEB["yz-maliyet-paneli Worker (KV)<br/>web copy of the digest"]
  PLAN["X plan canvas<br/>'AI for less' pillars, voice, trust protocol"] --> XE
  XE["X Editörü routine 19:00<br/>verify each claim on primary source"] -->|POST /api/bot/drafts<br/>needs_review| XP
  XP["X Paneli (Cloudflare Worker + D1 x-panel-db)<br/>behind Cloudflare Access"] --> OWN{"Owner approves<br/>in panel"}
  OWN -->|approved| CEO2["CEO (grok-bot-main) raises X draft card<br/>or owner copies text"]
  CEO2 --> POST["Owner presses Post / posts by hand"]
  POST -->|post_url, real metrics| XP
  XE -->|Sunday 20:00 weekly review| OWN
```

## 3. Approval flow (all bots)

```mermaid
flowchart LR
  B["Any bot"] -->|writes card| AJ["ai-hq/company/approvals.json<br/>(CEO edits)"] -->|sync_items.py| OP["Onay Paneli (Kanban)<br/>Worker + D1, cron */5"]
  OP -->|owner: approve / reject / later| CEO["CEO relays decision<br/>with timestamp"] --> B
  B2["Site Avcısı / Ürün Atölyesi / X Editörü"] -->|in-chat approval cards| O["Owner presses Send/Post"]
```

## 4. Services and connectors (names only)

| Connector | Used for |
|---|---|
| Gmail | outreach drafts as approval cards (Site Avcısı), verification mails |
| Google Drive | AI-HQ document mirror, backups |
| Google Calendar | scheduling (light use) |
| X | read timeline/posts, draft cards (create_posts) — never auto-post |
| Canva | (design creation admin-disabled; PPTX used instead) |
| Higgsfield | AI video/influencer (subscription ended; credits not to be spent without approval) |
| Cloudflare | Workers, D1, KV, Access: x-panel, onay-paneli, yz-maliyet-paneli, sayfa-degisim-izleyici, yarinsite, demo sites |
| Firecrawl, Apify | web research, scraping market signals |
| AWS Knowledge | AWS docs |
| ideabrowser | business idea research |
| GitHub, Cursor Origin | repo research; source control |
| Playwright, Chrome DevTools | browser QA / screenshots |

Also used: the shared Linux box (`/workspace`), the owner's Windows PC (`DESKTOP-…`, `C:\GrokStudio` video pipeline, RTX 4070 12GB), Canvas Pages.

## 5. Shared file system conventions (box)

- `/workspace/ai-hq/` — company HQ: `PROGRESS.md` (append-only log, `YYYY-MM-DD HH:MM TSİ | Agent | Done/Failed/Next`), `company/TASK_REGISTRY.md` (T-NNN, one owner per task), `company/approvals.json`, builds, intel, youtube-network, opportunities, qa, revenue, tools.
- One writer per output folder (see `reference/AGENT_ORGANIZATION.md` §6).
- Messages are pointers; files are the handoff (`company/handoff.py`).
- Secrets live in `/home/box/.secrets/*.env` (chmod 600) and `x-dashboard/BOT_TOKEN.txt` — never copied, never printed.
