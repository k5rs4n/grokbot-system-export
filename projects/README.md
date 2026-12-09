# Projects, dashboards and canvases

All Cloudflare resources are on the owner's own Cloudflare account (free tiers) under the workers.dev subdomain `site-demo-tr`; they keep running independently of Grok Bot. Secrets are **not** included: re-enter them manually.

| Project | What | Where (old) | Restore notes | Secrets to re-enter manually |
|---|---|---|---|---|
| X Paneli (`x-dashboard/`) | Ideas, drafts, approvals, calendar, analytics for @old_laik | Worker `x-panel` + D1 `x-panel-db` (`da20459c-2500-4208-b6a8-db8de96d1109`) + Cloudflare Access (email OTP) | Keeps running. Source on box `/workspace/x-dashboard` (not in this repo); schema in `x-dashboard/schema.sql`. Export D1 (`wrangler d1 export x-panel-db`). On a new bot, give X Editörü the README + a new bot token. | `BOT_TOKEN` (rotate!), Access AUD, account id |
| Onay Paneli (`onay-paneli/`) | Kanban for all owner approvals/questions | Worker `onay-paneli` + D1 `onay-paneli`, cron `*/5` | Source `ai-hq/builds/onay-paneli`. Cards come from `ai-hq/company/approvals.json` via `sync_items.py`. | `ROUTINE_WEBHOOK_SECRET`, panel tokens |
| YZ maliyet paneli (`yz-maliyet-paneli/`) | Web copy of the daily AI cost digest | Worker + KV | Fed from the digest canvas arrays | `PANEL_ACCESS_KEY`, `UPDATE_TOKEN`, `SESSION_SECRET`, `VAULT_KEY` |
| HQ dashboard / hq-status | Static status report of ai-hq | Python, box only | `python3 hq_dashboard.py` | none |
| Sayfa Değişim İzleyici | Page change monitor micro-SaaS | Worker preview (public launch rejected 2026-12-08) | Preview only | `APP_SECRET`, Telegram bot token (not set) |
| FlowReceipt | Run receipts/alerts for automations | Local MVP, not deployed | — | `.dev.vars` values |
| Yarınsite | 24h websites + "Dijital Çalışan" for Turkish SMBs | Worker (noindex) | Built on Site Avcısı pipeline | per README |
| Pasif gelir hatları | 3 automated idea/lead pipelines → approval cards | box `ai-hq/pasif-gelir` | crons suggested | none |
| Böcek Stüdyosu | "Mahalle Böcekleri" viral bug-character video series | box `/workspace/bocek-studyosu` | — | none |
| YouTube network | 10 channels, 30 pilot packages | box `ai-hq/youtube-network`, backup `AI-BUSINESS-ECOSYSTEM/02_YOUTUBE` | Not in this repo (large); see backup zip/Drive | API keys for Pexels/Pixabay/Smithsonian/Europeana |
| Local video pipeline GB-5 | `C:\GrokStudio` on the owner's PC | PC | phases 0-3 installed | none |

Full backup of all project files (1.7 GB, excludes secrets): `/workspace/AI-BUSINESS-ECOSYSTEM` and zips (`AI-BUSINESS-ECOSYSTEM-20261208-*.zip`, copy on Google Drive). This repo is the *system/config* layer, not the bulk files.

## Canvas Pages (`canvases/`)

Source (`source.canvas.tsx`) + metadata copied for re-creation with WriteCanvas on the new account. Old links will stop working; new ids will differ.

| id | Title | Owner bot | Last update |
|---|---|---|---|
| 517f5c08-ba38-4966-a20d-ed32715a0e40 | X hesabı büyüme ve güven planı: AI for less | CEO | 2026-12-05 |
| 9ba09fdc-5402-4880-b07e-584b03e240f4 | YZ maliyet tasarrufu paneli (daily digest) | CEO | 2026-12-09 |
| e646859d-d6c9-491c-b4e7-6f70e2733330 | AI-HQ Operations Dashboard | CEO | 2026-12-09 |
| 4d187cf0-f465-4995-a4b6-00b651fe7133 | Weekly KPI Dashboard | CEO | 2026-12-08 |
| 06f984e8-d710-4867-a27b-9dda109be9d6 | Yerel video üretim planı (Ottoman belgesel kanalı) | CEO | 2026-12-05 |
| 599c5c43-f2eb-4c9c-933a-176a08da462f | Yüzsüz YouTube nişi araştırması | Klip Ustası | 2026-12-04 |
| f4e7725f-2b61-47a1-99eb-cecd4cbd1716 | Ürün Atölyesi — Ürün Kataloğu (images not copied) | Ürün Atölyesi | 2026-12-09 |
| bf82b056-4172-4ac0-a575-d5e43b04358b | Site Avcısı CRM | Site Avcısı | 2026-12-09 — **source not copied** (third-party business contact data); data lives in `site-avcisi/crm.json` on the box |
