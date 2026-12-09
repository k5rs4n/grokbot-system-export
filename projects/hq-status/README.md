# hq-status — AI-HQ status report generator

Reusable internal tool. Reads the `ai-hq` workspace and writes a status report as Markdown and HTML.

- **Outputs:** `<root>/reports/STATUS.md` and `<root>/reports/STATUS.html` (default root `/workspace/ai-hq`)
- **Dependencies:** Python 3.8+ standard library only. No network, no paid APIs.
- **Cost:** 0
- **Safety:** read-only on every input; the only files written are `STATUS.md` / `STATUS.html` in `--out`.

## What the report contains
1. **Generated timestamp** in Europe/Istanbul, labelled `TSİ`.
2. **Counts**: tools tested, opportunities scored, channels planned, builds. Each has a "Basis" column explaining where the number came from.
3. **Per-agent last update**: every agent in the `docs/ORG.md` table (plus any other agent name seen in `PROGRESS.md`, marked *not in ORG.md*), with last timestamp, age, entry count, last message, and a **silent** flag when there is no entry or the last one is older than 24 h.
4. **Recent activity**: the last 15 `PROGRESS.md` entries, newest first.

Missing or empty inputs never crash the tool: the value shows **no data yet**, and missing key files are listed under *Notes*.

## Run
```bash
cd /workspace/ai-hq/builds/hq-status
python3 hq_status.py                                   # --root /workspace/ai-hq --out /workspace/ai-hq/reports
python3 hq_status.py --root /path/to/ai-hq --out /path/to/reports
python3 hq_status.py --stdout                          # also print STATUS.md
python3 hq_status.py --now "2026-12-08 12:00"           # fix "now" (for reproducible silent checks)
```

## Test
```bash
cd /workspace/ai-hq/builds/hq-status
python3 -m unittest -v test_hq_status
```
The tests use temporary fixture directories (a full sample workspace and an empty root) and never touch the real `/workspace/ai-hq`.

## Inputs and parsing assumptions (heuristic)
| Source | Used for | Rule |
|---|---|---|
| `PROGRESS.md` | per-agent updates, recent activity | A line counts if it starts (optionally after a bullet `-`/`*`/`1.` or `[`) with `YYYY-MM-DD HH:MM[:SS]`, optional zone label (`TSİ`, `TSI`, `TRT`, `UTC+3`). Then `Agent` and message separated by `\|`, ` — `, ` – `, ` - `, or `Agent: message`. Headings and other lines are ignored. Agent names are matched case-insensitively with whitespace collapsed. Timestamps are assumed to be TSİ. |
| `docs/ORG.md` | agent list | First Markdown table whose header has an "Agent"/"Ajan"/"Ekip" column. |
| `REGISTRY.md` | tools tested | Data rows of all Markdown tables, excluding placeholder rows (`_(henüz yok)_`, `—`, `-`, empty…). If no table, bullet items are counted. **Authoritative when it has rows.** |
| `tools/tests/` | tools tested (fallback) | If REGISTRY has no rows: distinct tool names inferred from file/folder names (leading token before `_`, `-`, `.`; e.g. `fw_test.py`, `fw_run_small.log`, `artifacts/piper-en.wav` → `fw`, `piper`). `_`-prefixed files (install logs/helpers), hidden files, and `envs/` are ignored. Generic folders (`artifacts/`, `logs/`…) don't count as tools. Per-tool subfolders (`tools/tests/<tool>/`) count as that tool. |
| `PIPELINE.md` | opportunities scored | Table rows (placeholder rows excluded), else bullet items. |
| `opportunities/briefs/` | opportunities scored | File count (+ non-hidden subfolders). If both PIPELINE and briefs have entries, the larger is used (avoids double counting). |
| `youtube-network/**` | channels planned | Union of: (a) rows of tables whose header contains "channel"/"kanal" (incl. CSV); (b) headings like `## Channel 3: Name` / `### Kanal 2`; (c) subfolders of `youtube-network/` other than `research/`, `scripts/`, `assets/`…, where a `channels/` container contributes each of its subfolders; (d) files whose name contains "channel"/"kanal" outside research folders. Scraped research (`.html`, `.html.txt`, `research/*.txt`) is **not** counted. |
| `builds/CATALOG.md` | builds | Table rows excluding placeholder rows. |

"no data yet" is shown when the sources are missing or contain no recognizable entries (instead of a misleading 0).

## Limits
- Heuristic parsing: unusual formats (e.g. tables without a separator row, free-text logs without timestamps) are skipped.
- Tool names inferred from file names are guesses (`fw` = faster-whisper). Once `REGISTRY.md` exists with rows, it is authoritative.
- Channel counting can double count if the same channel appears both as a table row and as a numbered heading (different keys).
- "Silent" for agents with no entries at all means "no PROGRESS entry yet", not necessarily inactivity.
- The HTML file is a single static file with inline CSS, no external assets or scripts.
