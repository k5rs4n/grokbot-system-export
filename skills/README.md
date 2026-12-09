# Skills

## User-created skills
`/home/box/agent-data/workflows/` was **empty** at export time (2026-12-09): the owner's bots had **0 user-created skills** (SKILL.md). Nothing to copy.

Reusable procedures that act like skills exist as files instead and are copied/linked in this repo:
- X dashboard bot API usage → `projects/x-dashboard/README.md` ("How bots should use it").
- Onay Paneli card sync (`approvals.json` → `sync_items.py`) → `projects/onay-paneli/README.md`.
- Pasif gelir pipeline pattern (cheap precheck → MCP steps → script → approval card) → `projects/pasif-gelir/README.md`.
- File handoff protocol and task registry → `reference/AGENT_ORGANIZATION.md`, `reference/WORKFLOWS_OS.md`.

Suggested first skills to create on the new account (with the platform's skill-authoring flow): `x-draft-verify` (trust protocol + dashboard POST), `approval-card` (approvals.json → Onay Paneli), `daily-digest` (the 18:00 CEO routine prompt).

## Platform-provided skills (not exported — they come with every Grok Bot account)
Bots relied mainly on: `x-api-mcp-guide` (before any X call), `routines`, `canvas`, `code-changes`, `source-control`, `send-on-behalf`, `agent-email`, `sign-in`, `office-pptx`, `slides`, `skill-authoring`, `unblock-research`, plus plugin skills (Cloudflare `wrangler`/`workers-best-practices`, Firecrawl, Apify, Canva).
