# RESTORE — checklist for the new Grok Bot account

Goal: the new account should behave like the long-used one. Work top to bottom; tick each box.

## 0. Before you start (old account / box, while still available)
- [ ] Rotate the X Paneli bot token (old value existed on the box) and export D1 databases: `wrangler d1 export x-panel-db`, `wrangler d1 export onay-paneli`, `sayfa-degisim-izleyici`.
- [ ] Keep the AI-BUSINESS-ECOSYSTEM zip on Google Drive (bulk project files).
- [ ] Push this repo to a **private** GitHub repo (owner decision).

## 1. Account basics
- [ ] Settings → time zone **Europe/Istanbul**.
- [ ] Settings → **Import Memory**: paste the block from `memory/memory-import-ready.md`.
- [ ] Auto-review allow instructions (optional, from old settings): "Use curl to upload files to Canva endpoints"; "Allow running commands, downloading tools from official sources and copying files on my desktop PC in C:\GrokStudio for the video pipeline."

## 2. Connectors (re-authorise each with your own account; no tokens are in this repo)
- [ ] Gmail · [ ] Google Drive · [ ] Google Calendar · [ ] X (@old_laik) · [ ] Canva · [ ] Higgsfield · [ ] Cloudflare · [ ] Firecrawl · [ ] Apify · [ ] AWS Knowledge · [ ] ideabrowser · [ ] GitHub · [ ] Cursor Origin · [ ] Playwright · [ ] Chrome DevTools
- [ ] Optional (were not signed in): Supabase, Adapter, Finance, Supermemory.
- [ ] Register your PC as a machine again (for `C:\GrokStudio` and Cursor use).
- [ ] Revoke old OAuth grants you no longer use (each service's security page).

## 3. Bots (see `bots/README.md` for the order)
For each bot:
- [ ] Create the bot with the exact **name** (Turkish names kept).
- [ ] Paste the profile description from `bots/<slug>/profile.md` (CEO: `role-prompt.md` + `persona.md`).
- [ ] Append the **global block** from `rules/global-rules.md` if the description doesn't already contain the rules.
- [ ] Replace placeholders: `<OWNER_GMAIL>` → your Gmail; old canvas links → new canvas links (after step 4); old agent ids → new ids (needed in X Paneli `bots` table and in prompts that mention teammates, e.g. Kanal Ağı → Klip Ustası).
- [ ] Pin the CEO.
Bots: CEO · Kanal Ağı Direktörü · Fırsat Analisti · Araç Kaşifi · QA ve Gelir Analisti · Rakip İstihbaratı · Senarist · SEO Uzmanı · Kapak Direktörü · AI Influencer Yöneticisi · Klip Ustası · SaaS Ustası · Ürün Atölyesi · Site Avcısı · X Editörü.

## 4. Canvas Pages
- [ ] Ask the CEO to recreate each Page from `projects/canvases/<id>/source.canvas.tsx` (WriteCanvas). Priority: X plan (517f5c08), YZ maliyet tasarrufu paneli (9ba09fdc), AI-HQ Operations Dashboard (e646859d), Weekly KPI (4d187cf0).
- [ ] Site Avcısı CRM: rebuild from `site-avcisi/crm.json` (not in this repo).
- [ ] Update the new canvas links in X Editörü's and the CEO's instructions and in the digest routine.

## 5. Box / files
- [ ] Restore the bulk files from the AI-BUSINESS-ECOSYSTEM zip to `/workspace/ai-hq` etc. (see `reference/recreation_guide.md`).
- [ ] Re-create secret files by hand (chmod 600), never in git: `/workspace/x-dashboard/BOT_TOKEN.txt`, `/home/box/.secrets/visual_fetch.env`, `/home/box/.secrets/maliyet_panel.env`, other `.env`/`.dev.vars`.

## 6. Dashboards (Cloudflare — these keep running on your account)
- [ ] X Paneli: if the Worker still runs, only give the new X Editörü the README and the new bot token; update `bots` table agent ids (`PATCH /api/bot/bots/<id>`). If rebuilding: `node build.mjs` + deploy (README "Deploy"), then `re-enter manually: BOT_TOKEN`, `ACCESS_AUD`, `TEAM_DOMAIN`, `ALLOWED_EMAIL`.
- [ ] Onay Paneli: `re-enter manually: ROUTINE_WEBHOOK_SECRET` and panel secrets; re-run `sync_items.py`.
- [ ] yz-maliyet-paneli: `re-enter manually: PANEL_ACCESS_KEY, UPDATE_TOKEN, SESSION_SECRET, VAULT_KEY`.
- [ ] Sayfa Değişim İzleyici: keep preview only (public launch rejected); `re-enter manually: APP_SECRET`.

## 7. Routines (`routines/ROUTINES.md`)
- [ ] CEO: daily 18:00 digest (saved prompt included).
- [ ] X Editörü: daily 19:00 drafting + Sunday 20:00 review.
- [ ] Site Avcısı: daily 10:00 (decide first whether to pause it).
- [ ] Ürün Atölyesi: weekdays 11:00 + Monday 10:00 summary.
- [ ] Optional: pasif-gelir pipelines with deterministic prechecks.

## 8. Verify
- [ ] Ask each bot "Who are you, who do you report to, what are your rules?" — compare with its profile.md.
- [ ] CEO: list teammates and ids; X Editörü: `GET /api/bot/whoami` works with the new token.
- [ ] First routine runs arrive at the right TSİ times.
- [ ] Open approvals carried over: YouTube pilots, products, Site Avcısı emails, X drafts (see `reference/FINAL_HANDOVER_REPORT.md` §12).
