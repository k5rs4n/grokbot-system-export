# X Paneli (@old_laik) — private dashboard for the global English AI X account

**URL:** https://x-panel.site-demo-tr.workers.dev  
**Login:** Cloudflare Access → email one-time PIN, allowed only for `<OWNER_GMAIL>` (session 7 days).  
**Rule:** The dashboard NEVER posts to X. `approved` = the owner approved it here. A Grok Bot agent later picks approved drafts and raises an X draft card; the owner presses **Post**.

## Cloudflare resources (account `<CLOUDFLARE_ACCOUNT_ID>`, free tiers)
| Resource | Value |
|---|---|
| Worker | `x-panel` (workers.dev subdomain `site-demo-tr`, preview/version URLs **disabled**) |
| D1 database | `x-panel-db` — id `da20459c-2500-4208-b6a8-db8de96d1109` |
| Zero Trust org | team domain `oldlaik-panel.cloudflareaccess.com` |
| Access app (UI + `/api/*`) | `X Panel (@old_laik)` id `bdfe42bf-780a-48fc-bd3d-4c775e03bfbc`, AUD `<HEX_REDACTED>`, policy: allow email `<OWNER_GMAIL>`, IdP: One-time PIN (`4f3be050-9423-4ec8-9f5e-20b8cc33b650`) |
| Access app (bot API) | `X Panel bot API (bearer token)` id `42845ed8-900e-4b07-ad82-2bf0ec1b8ac6`, path `/api/bot`, policy **bypass** — the Worker enforces the bearer token |
| Worker vars | `TEAM_DOMAIN`, `ACCESS_AUD`, `ALLOWED_EMAIL` |
| Worker secret | `BOT_TOKEN` (value in `/workspace/x-dashboard/BOT_TOKEN.txt`, chmod 600 — never paste it in chat) |

Security layers: (1) Access at the edge; (2) the Worker verifies `Cf-Access-Jwt-Assertion` itself (RS256 via team certs, `aud`, `iss`, `exp`, email == ALLOWED_EMAIL) on every UI and `/api/*` request; (3) `/api/bot/*` requires `Authorization: Bearer <BOT_TOKEN>` (constant-time compare); (4) CSP, no inline scripts, same-origin check on writes, `noindex`.
No ADMIN_TOKEN was created because Access was configured successfully.

## Layout
```
src/worker.js      Worker: auth + JSON API + serves UI
public/            index.html, app.js, style.css (vanilla JS, Turkish UI)
src/assets.js      generated (public/* inlined)
bundle/worker.js   generated single-file module that is deployed
sql/schema.sql     D1 schema      sql/seed.sql  seed (bots, settings, starter sources, 4 example ideas)
build.mjs          builds bundle + deploy/exec_deploy.js (Cloudflare MCP `execute` payload)
deploy/config.json ids used by build
wrangler.jsonc     for local `wrangler dev` (LOCAL_DEV=true in .dev.vars bypasses auth on localhost only)
test_e2e.sh        bot API e2e test (creates [E2E-TEST] rows — delete afterwards)
test_jwt.mjs       unit test of Worker JWT verification
qa_shots.mjs       headless Chrome screenshots against local wrangler dev → qa-screens/
```

## Deploy
Deployed via the Cloudflare API (MCP `user-Cloudflare` → `execute`), not wrangler login:
1. `node build.mjs` → writes `bundle/worker.js` and `deploy/exec_deploy.js` (uses `keep_bindings: ["secret_text"]`, so the secret is kept).
2. Call `execute` with `code: "$file:/workspace/x-dashboard/deploy/exec_deploy.js"`.
To rotate the bot token: write a new value into BOT_TOKEN.txt, `node build.mjs --with-secret`, run `deploy/exec_deploy_secret.js` the same way, then **delete that file** (it contains the secret).

## D1 schema (summary)
- **ideas**(id, title, pillar, source_urls JSON, notes, status `new|shortlisted|drafted|archived`, is_example, created_by, created_at, updated_at)
- **drafts**(id, idea_id, text, thread_parts JSON[] (parts 2..n), media_notes, sources JSON[] (required for approval), fact_check `unchecked|verified|disputed`, fact_check_notes, pillar, scheduled_for (ISO UTC), status `idea|draft|needs_review|approved|card_raised|posted|rejected`, reviewer_notes, post_url, posted_at, is_example, created_by, created_at, updated_at)
- **draft_history**(id, draft_id, action `create|edit|status|note`, from_status, to_status, snapshot JSON, note, actor, created_at)
- **sources**(id, name, handle, url, kind, category, trust `high|medium|low`, notes, active)
- **account_snapshots**(date PK YYYY-MM-DD, followers, following, posts_count, notes)
- **post_metrics**(id, draft_id, post_url, date, impressions, likes, reposts, replies, bookmarks, profile_visits; UNIQUE(post_url,date))
- **bots**(id slug PK, name, role, agent_id, status `active|idle|error|planned|paused`, last_run_at, last_result)
- **bot_logs**(id, bot_id, level `info|warn|error|success`, message, created_at)
- **settings**(key PK, value): `pillars` (JSON array), `cadence`, `voice`, `growth_plan`, `posting_rule`, `bot_can_approve` ('0' default), `timezone`

Status flow (enforced server-side):
```
idea → draft | rejected
draft → needs_review | rejected
needs_review → approved | draft | rejected
approved → card_raised | draft | rejected
card_raised → posted | approved | rejected
rejected → draft          posted → (final)
```
Approval gate: ≥1 source URL, fact_check = verified, main text non-empty, every part ≤ 280 (X weighted count: URL = 23, CJK/emoji = 2). Bots cannot approve unless the owner turns on `bot_can_approve` in Settings (bots cannot change that setting). Editing text/parts/sources of an `approved`/`card_raised` draft sends it back to `needs_review`. Rejecting requires a note.

## HTTP API
Base for bots: `https://x-panel.site-demo-tr.workers.dev/api/bot` with headers `Authorization: Bearer $(cat /workspace/x-dashboard/BOT_TOKEN.txt)`, `X-Bot-Name: <bot name>` (recorded as actor), `content-type: application/json`. The UI uses the same routes under `/api` (Access session).

| Method & path | Purpose |
|---|---|
| GET /whoami, GET /meta | identity; counts, upcoming, transitions |
| GET /ideas?q=&status=&pillar= · POST /ideas · GET/PATCH/DELETE /ideas/:id | ideas |
| POST /ideas/:id/to-draft `{text?}` | creates a draft from an idea (copies sources/pillar) |
| GET /drafts?status=a,b&pillar=&fact_check=&q= · POST /drafts | drafts list / create (status idea/draft/needs_review only) |
| GET /drafts/:id (includes `gate` problems) · PATCH /drafts/:id · DELETE /drafts/:id | read / edit (history recorded) / delete |
| POST /drafts/:id/status `{status, note?, post_url?}` | status transition with gate |
| POST /drafts/:id/notes `{note}` · GET /drafts/:id/history | reviewer notes / edit history |
| GET /calendar?from=ISO&to=ISO | scheduled drafts in range |
| GET/POST /sources · PATCH/DELETE /sources/:id | trusted sources |
| GET/POST /analytics/account `{date, followers, following, posts_count}` · DELETE /analytics/account/:date | daily account snapshots (upsert by date) |
| GET/POST /analytics/posts `{post_url, date, impressions, likes, reposts, replies, bookmarks, profile_visits, draft_id?}` · DELETE /analytics/posts/:id | per-post metrics (upsert by url+date) |
| GET/POST /bots · PATCH /bots/:id `{status,last_run_at,last_result,...}` | bot registry |
| GET /bots/:id/log · POST /bots/:id/log `{level, message, mark_run?}` | bot log (mark_run updates last_run_at/last_result/status) |
| GET /settings · PUT /settings `{pillars:[], cadence, voice, growth_plan}` | settings |

Examples:
```bash
T=$(cat /workspace/x-dashboard/BOT_TOKEN.txt); B=https://x-panel.site-demo-tr.workers.dev/api/bot
H=(-H "Authorization: Bearer $T" -H "X-Bot-Name: X Editörü" -H "content-type: application/json")
curl -s "${H[@]}" -X POST $B/ideas -d '{"title":"...","pillar":"Free tools & APIs","source_urls":["https://..."]}'
curl -s "${H[@]}" -X POST $B/drafts -d '{"text":"...","thread_parts":["..."],"sources":["https://..."],"fact_check":"verified","pillar":"Free tools & APIs","scheduled_for":"2026-12-07T09:00:00Z","status":"needs_review"}'
curl -s "${H[@]}" "$B/drafts?status=approved"                       # what to raise X cards for
curl -s "${H[@]}" -X POST $B/drafts/12/status -d '{"status":"card_raised","note":"X draft card raised"}'
curl -s "${H[@]}" -X POST $B/drafts/12/status -d '{"status":"posted","post_url":"https://x.com/old_laik/status/..."}'
curl -s "${H[@]}" -X POST $B/bots/x-editoru/log -d '{"level":"success","message":"3 drafts sent to review","mark_run":true}'
```

## How bots should use it
- **X Editörü** (`x-editoru`): read `GET /settings` (pillars, voice), create ideas, write drafts with sources, set `fact_check` honestly, move to `needs_review`. Never approve.
- **Grok Bot main** (`grok-bot-main`): poll `GET /drafts?status=approved`, raise an X draft card per draft (the owner presses Post), then set `card_raised`; after the owner posts, set `posted` with `post_url`. Never post directly.
- **Analytics**: write daily `POST /analytics/account` and per-post `POST /analytics/posts` only with real numbers read from X. No estimates.
- Every bot: `POST /bots/<id>/log` with `mark_run:true` at the end of each run.
- Direct SQL is also possible via the Cloudflare MCP: `d1_studio` (read-only) or `execute` → `POST /accounts/{account_id}/d1/database/da20459c-2500-4208-b6a8-db8de96d1109/query` `{sql, params}`. Prefer the HTTP API for writes, because it enforces the status flow, approval gate and history.

Bot ids: `grok-bot-main` (1dc164c5-c74c-4f43-ae69-73ffc636dcc0), `x-editoru` (0f6935c1-8530-41a2-b17b-b90735b84acf), `site-avcisi` (fc8c3533-692c-47d8-8ae7-130b9f61a6f0), `urun-atolyesi` (5f375910-3b6e-4a83-80c7-8436e20158ac), `klip-ustasi` (af0f5bad-fd47-4bc4-ae0a-7b9824c05f76). Chat link: `grokbot://app/v1/agent?id=<agent_id>`.

## Local dev
`npx wrangler d1 execute x-panel-db --local --file sql/schema.sql && ... --file sql/seed.sql`, then `node build.mjs && npx wrangler dev --local` (http://localhost:8787, auth bypassed only on localhost via .dev.vars).

## Cost
Workers Free, D1 Free, Zero Trust Free (≤50 users) — $0.
