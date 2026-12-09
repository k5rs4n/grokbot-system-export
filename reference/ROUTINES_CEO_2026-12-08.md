# CEO (Grok Bot) routines — exported 2026-12-08
## Günlük YZ maliyet düşürme raporu
- id: g-nl-k-ai-kampanya-cretsiz-api-zeti
- schedule: daily 18:00 Europe/Istanbul (cron `0 18 * * *`), flexible ±15 min
- delivers to: owner chat
- Saved prompt: daily Turkish report of AI cost-saving content from last ~24h: (a) hidden GitHub repos / OSS alternatives to paid AI tools, (b) free AI tool plans/trials/credits/promos, (c) free or cheap APIs (OpenRouter :free etc.), (d) CLI tool tips (Codex CLI, Claude Code, OpenCode, Gemini CLI...), (e) notable launches that change cost/quality; flag price increases. Sources: curated SOURCES list in dashboard canvas 9ba09fdc-5402-4880-b07e-584b03e240f4, @JamesMalsawm, @ersinkoc, owner's X home timeline, public X search, web checks. Verify, never invent. Update canvas arrays OFFERS, REPOS, CONTENT, SOURCES (dedupe, mark expired, refresh LAST_UPDATED). Send 5–8 top items grouped by type with links + dashboard link https://cursor.com/canvas/store-eee65a96-f133-48bc-a20b-6c6268bb0af7/9ba09fdc-5402-4880-b07e-584b03e240f4.
- Platform-dependent: YES (Grok Bot routine + Canvas). Recreate with any cron + LLM + X API.
