# hq-dashboard

Central dashboard for the AI-HQ agent team. Python 3 standard library only, read-only on inputs, no network. It wraps `builds/hq-status` (re-uses its Markdown and PROGRESS parsers; `hq_status.py` is unchanged).

## Run
```
cd /workspace/ai-hq/builds/hq-dashboard
python3 hq_dashboard.py            # writes reports/dashboard-data.json and reports/DASHBOARD.html
python3 e2e_check.py               # writes company/E2E_TEST_RESULTS.md from evidence on disk
python3 -m unittest test_hq_dashboard test_e2e_check   # 20 tests
```
Options: `--root`, `--out`, `--config`, `--now ISO`, `--stdout`.

## Sources
| Panel | Source |
|---|---|
| Tasks, failed, approvals (NEEDS-APPROVAL) | `company/TASK_REGISTRY.md` (including orphan rows and the QA verdict table) |
| Handoffs | `company/handoffs/HO-*.json` |
| Agents and last activity | `company/AGENT_REGISTRY.json` + newest of PROGRESS line, registry update, handoff update, or file mtime for agents outside ai-hq (`dashboard_config.json`) |
| Tools, ideas, channels | `tools/REGISTRY.md`, `opportunities/PIPELINE.md`, `youtube-network/CHANNEL_BRIEFS.md` (correct paths; regression-tested against QA findings H1, H3, H4) |
| Assets | image, video and audio files in the tree (skips node_modules, envs, models, caches) |
| Research | key files listed in `dashboard_config.json` |
| Known approvals and costs | `dashboard_config.json` (hand-maintained; estimates labelled) |

## Dependencies
Python 3.9+ (uses `zoneinfo`; falls back to UTC+3). `builds/hq-status/hq_status.py` must stay next to it.

## Limits
Static snapshot: nobody regenerates it automatically until a routine is created. Agent state is inferred from timestamps, not from live process status. Message traffic between agents is not logged on disk.
