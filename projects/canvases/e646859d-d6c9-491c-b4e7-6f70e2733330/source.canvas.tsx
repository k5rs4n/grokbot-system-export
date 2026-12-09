import { Page, Section, Text, Table, Metrics, Callout, Bars, Segmented, Grid, TableOfContents, BulletList, CodeBlock, useState } from "grok/canvas";

const LAST_UPDATED = "2026-12-09 08:55 TSİ (Europe/Istanbul)";

type Task = [string, string, string, string, string];
const TASKS: Task[] = [
  ["T-001", "Niche portfolio, top-3 channel briefs, pilot brief", "Kanal Ağı Direktörü", "done", "PASS-WITH-ISSUES"],
  ["T-002", "OSS tool registry and box tests", "Araç Kaşifi", "done", "PASS-WITH-ISSUES"],
  ["T-003", "Opportunity pipeline and #1 MVP spec", "Fırsat Analisti", "done", "PASS-WITH-ISSUES"],
  ["T-004", "hq-status reporting tool", "SaaS Ustası", "done", "PASS-WITH-ISSUES"],
  ["T-005", "MVP Sayfa Değişim İzleyici", "SaaS Ustası", "in progress", "PASS-WITH-ISSUES (preliminary)"],
  ["T-006", "Pilot video production (South Sea Bubble)", "Klip Ustası", "open", "-"],
  ["T-007", "Pilot full script", "Senarist", "done", "PASS-WITH-ISSUES (light)"],
  ["T-008", "Pilot SEO package", "SEO Uzmanı", "done", "PASS-WITH-ISSUES (light)"],
  ["T-009", "Pilot thumbnails (South Sea Bubble)", "Kapak Direktörü", "done", "PASS-WITH-ISSUES (light)"],
  ["T-010", "Competitor intel: business and economic history", "Rakip İstihbaratı", "done", "-"],
  ["T-011", "AI persona for the AI tools channel (draft)", "AI Influencer Yöneticisi", "done", "-"],
  ["T-012", "QA review: hq-status, tool claims, MVP", "QA ve Gelir Analisti", "done", "-"],
  ["T-020", "TASK 02 phase 4: templates and automation scripts", "SaaS Ustası", "done", "-"],
  ["T-021", "TASK 02 phase 1: 30-niche research, top 10", "Kanal Ağı Direktörü", "done", "-"],
  ["T-022", "Channel folder 01 business history", "Kanal Ağı Direktörü", "in progress", "-"],
  ["T-023", "Channel folder 02 art history", "Kanal Ağı Direktörü", "in progress", "-"],
  ["T-024", "Channel folder 03 ancient and medieval", "Kanal Ağı Direktörü", "in progress", "-"],
  ["T-025", "Channel folder 04 space and science", "Kanal Ağı Direktörü", "in progress", "-"],
  ["T-026", "Channel folder 05 maritime history", "Kanal Ağı Direktörü", "in progress", "-"],
  ["T-027", "Channel folder 06 computing history", "Kanal Ağı Direktörü", "in progress", "-"],
  ["T-028", "Channel folder 07 aviation and aerospace", "Kanal Ağı Direktörü", "in progress", "-"],
  ["T-029", "Channel folder 08 math and physics", "Kanal Ağı Direktörü", "in progress", "-"],
  ["T-031", "Channel folder 09 engineering megaprojects", "Kanal Ağı Direktörü", "in progress", "-"],
  ["T-032", "Channel folder 10 geography and maps", "Kanal Ağı Direktörü", "in progress", "-"],
  ["T-033", "Competitor files for channels 01 to 10", "Rakip İstihbaratı", "done", "-"],
  ["T-030", "Revenue Opportunity Engine (TASK 06)", "Fırsat Analisti", "done", "-"],
  ["T-007b", "TASK 02: 3 pilot packages per channel", "Senarist", "done", "-"],
  ["T-034", "TASK 02 thumbnails: 3 concepts per pilot, channels 01 to 10", "Kapak Direktörü", "done", "-"],
  ["T-35", "TASK 02 SEO: seo.md for pilots of channels 01 to 05", "SEO Uzmanı (executor)", "done", "-"],
  ["T-036a", "TASK 02 SEO: seo.md x3 for channel 06 computing history", "SEO Uzmanı (executor)", "done", "-"],
  ["T-036b", "TASK 02 SEO: seo.md x3 for channel 07 aviation and aerospace", "SEO Uzmanı (executor)", "done", "-"],
  ["T-036c", "TASK 02 SEO: seo.md x3 for channel 08 math and physics", "SEO Uzmanı (executor)", "done", "-"],
  ["T-036d", "TASK 02 SEO: seo.md x3 for channel 09 engineering megaprojects", "SEO Uzmanı (executor)", "done", "-"],
  ["T-036e", "TASK 02 SEO: seo.md x3 for channel 10 geography and maps", "SEO Uzmanı (executor)", "done", "-"],
];

const PROJECTS: string[][] = [
  ["YouTube network and South Sea Bubble pilot", "A", "active", "5 of 6"],
  ["Open-source tool registry", "D", "done", "1 of 1"],
  ["Opportunity pipeline to MVP (Sayfa Değişim İzleyici)", "E to C", "active", "1 of 2"],
  ["Reporting: hq-status and hq-dashboard", "F", "done", "1 of 1"],
  ["AI influencer persona (draft, owner approval pending)", "B", "done", "1 of 1"],
  ["QA, security and revenue review", "F", "done", "1 of 1"],
  ["10-channel YouTube network (TASK 02)", "A", "active", "4 of 14"],
  ["Revenue Opportunity Engine (TASK 06)", "F", "done", "1 of 1"],
  ["Unassigned tasks (not mapped in dashboard_config.json)", "", "done", "7 of 7"],
];

const AGENTS: string[][] = [
  ["CEO", "CEO Master Agent", "silent", "Dec 8 08:47", "handoff HO-20261208-08"],
  ["Kanal Ağı Direktörü", "YouTube Strategist", "recent", "Dec 8 13:38", "PROGRESS.md"],
  ["Senarist", "Scriptwriter", "recent", "Dec 8 10:27", "PROGRESS.md"],
  ["SEO Uzmanı", "YouTube SEO Specialist", "recent", "Dec 8 10:29", "PROGRESS.md"],
  ["Kapak Direktörü", "Thumbnail Creative Director", "recent", "Dec 8 10:37", "PROGRESS.md"],
  ["Rakip İstihbaratı", "Competitor Intelligence Analyst", "recent", "Dec 8 10:09", "PROGRESS.md"],
  ["AI Influencer Yöneticisi", "AI Influencer Manager", "recent", "Dec 8 13:50", "PROGRESS.md"],
  ["Klip Ustası", "Video Production Specialist", "silent", "Dec 8 08:40", "TASK_REGISTRY T-006"],
  ["Fırsat Analisti", "SaaS Product Manager", "recent", "Dec 8 09:21", "PROGRESS.md"],
  ["SaaS Ustası", "Full-Stack Developer", "recent", "Dec 8 12:58", "PROGRESS.md"],
  ["Araç Kaşifi", "GitHub Research Engineer", "recent", "Dec 8 09:55", "PROGRESS.md"],
  ["QA ve Gelir Analisti", "QA, Security and Revenue Analyst", "silent", "Dec 8 08:52", "PROGRESS.md"],
  ["Ürün Atölyesi", "Digital Product Studio (support)", "recent", "Dec 8 11:29", "file mtime (outside ai-hq)"],
  ["Site Avcısı", "Website Sales Leads (support)", "recent", "Dec 8 10:27", "file mtime (outside ai-hq)"],
  ["X Editörü", "X Content Editor (support)", "silent", "Dec 6 19:05", "file mtime (outside ai-hq)"],
];

const APPROVALS: string[][] = [
  ["Site Avcısı: 18 demo sites to review before any outreach", "External messages (owner presses Send)", "18 (directory count)"],
  ["Ürün Atölyesi: 5 digital products to review before listing", "Publishing or storefront listing", "5 (directory count)"],
  ["X Editörü: post drafts in the X panel", "Publishing (owner posts)", "3 draft files found; the panel is authoritative and was not opened"],
  ["GitHub backup: private repo for ai-hq (skipped, Drive mirror used)", "Creating remote repositories", "Decision pending"],
  ["SaaS deploy: public launch of Sayfa Değişim İzleyici", "Public launch", "Live acceptance still failing (AC1)"],
];

const HANDOFFS: string[][] = [
  ["HO-20261208-01", "C", "Fırsat Analisti to SaaS Ustası", "T-005", "in progress"],
  ["HO-20261208-02", "A", "Kanal Ağı Direktörü to Klip Ustası", "T-006", "sent"],
  ["HO-20261208-03", "D", "Kanal Ağı Direktörü to Araç Kaşifi", "none", "sent"],
  ["HO-20261208-04", "A", "SEO Uzmanı to Kapak Direktörü", "T-009", "completed"],
  ["HO-20261208-05", "E", "Fırsat Analisti to CEO", "T-003", "completed"],
  ["HO-20261208-06", "D", "Araç Kaşifi to CEO", "T-002", "completed"],
  ["HO-20261208-07", "A", "Kanal Ağı Direktörü to CEO", "T-001", "completed"],
  ["HO-20261208-08", "A", "SEO Uzmanı to CEO", "T-008", "completed"],
  ["HO-20261208-09", "C", "SaaS Ustası to CEO", "T-004", "completed"],
];

const MEDIA: string[][] = [
  ["video", "tools/tests/artifacts/ffmpeg-demo.mp4"],
  ["video", "tools/tests/artifacts/hyperframes-demo.mp4"],
  ["video", "tools/tests/artifacts/moviepy-demo.mp4"],
  ["video", "youtube-network/automation/tests/e2e/ssb-sample-run/drafts/draft.mp4"],
  ["video", "tools/discovery/tests/artifacts/bbb_30s.mp4"],
  ["video", "tools/discovery/tests/artifacts/bbb_subtitled.mp4"],
  ["video", "youtube-network/pilot-ch1/video.mp4"],
  ["video", "youtube-network/renders/south-sea-bubble/preview_90s_480p.mp4"],
  ["video", "youtube-network/renders/south-sea-bubble/preview_full_480p.mp4"],
  ["video", "youtube-network/renders/south-sea-bubble/video.mp4"],
  ["audio", "tools/tests/artifacts/kokoro-af_heart.wav"],
  ["audio", "tools/tests/artifacts/kokoro-am_michael.wav"],
  ["audio", "tools/tests/artifacts/kokoro-tr-unsupported-demo.wav"],
  ["audio", "tools/tests/artifacts/piper-en.wav"],
  ["audio", "tools/tests/artifacts/piper-tr-long.wav"],
  ["audio", "tools/tests/artifacts/piper-tr.wav"],
  ["audio", "youtube-network/automation/tests/e2e/ssb-sample-run/drafts/vo/narration.mp3"],
  ["audio", "youtube-network/automation/tests/e2e/ssb-sample-run/drafts/vo/narration.wav"],
  ["audio", "tools/tests/artifacts/juno-parallax/ (24 voice test files: af_bella, af_heart, bf_emma, piper-alba at 0.95, 1.0, 1.05; mp3 and wav)"],
  ["audio", "youtube-network/pilot-ch1/assets/music/Handel_-_Suites_for_Harpsichord_-_No.5_in_E_major_-_The_Harmonious_Blacksmith.ogg"],
];

const IMAGE_FOLDERS = [
  { label: "youtube-network/channels", value: 972, display: "972" },
  { label: "youtube-network/research", value: 182, display: "182" },
  { label: "youtube-network/thumbnails", value: 87, display: "87" },
  { label: "builds/onay-paneli", value: 43, display: "43" },
  { label: "youtube-network/pilot-ch1", value: 29, display: "29" },
  { label: "builds/yarinsite", value: 26, display: "26" },
  { label: "influencer", value: 16, display: "16" },
  { label: "builds/yz-maliyet-paneli", value: 15, display: "15" },
  { label: "other (flowreceipt, tools, automation, docs, renders)", value: 12, display: "12" },
];

const RESEARCH: string[][] = [
  ["tools/REGISTRY.md", "AI tools registry: 42 open-source replacements, licence red flags"],
  ["tools/tests/*-2026-12-08.md", "10 box test reports (Piper, Kokoro, faster-whisper, llama.cpp, Crawl4AI, Scrapling, HyperFrames, MoviePy)"],
  ["opportunities/PIPELINE.md", "10 scored micro-SaaS ideas, #1 Sayfa Değişim İzleyici 23 of 30"],
  ["opportunities/briefs/*.md", "Briefs for the top 3 ideas"],
  ["youtube-network/NICHE_PORTFOLIO.md", "Niche portfolio v1 (top 10 ranked)"],
  ["youtube-network/CHANNEL_BRIEFS.md", "Briefs for channels 1 to 3"],
  ["youtube-network/PILOT_BRIEF_CH1.md", "South Sea Bubble pilot brief"],
  ["youtube-network/scripts/ch1/south-sea-bubble.md", "Full pilot script with fact-check table"],
  ["youtube-network/seo/south-sea-bubble.md", "SEO package with 54 sourced data points"],
  ["youtube-network/thumbnails/south-sea-bubble/reference_study.md", "Competitor thumbnail study"],
  ["intel/business-economic-history.md", "Competitor intelligence for the first channel niche"],
  ["intel/saas-*.md", "Competitor intelligence for the three SaaS ideas"],
  ["revenue/MODELS_ANALYSIS.md", "10 revenue models analysed"],
  ["revenue/PAYMENTS_TR.md", "Getting paid from Türkiye"],
  ["docs/AUDIT.md and docs/audit/*.md", "Goals audit and capability report"],
  ["qa/*-review.md", "7 QA reviews, all PASS-WITH-ISSUES"],
];

const COSTS: string[][] = [
  ["Infrastructure (Cloudflare free tiers, box)", "0", "actual", "No paid plan purchased"],
  ["Firecrawl credits used in the capability audit", "not shown", "actual", "1 credit used"],
  ["Higgsfield and other paid video credits", "0", "actual", "No spend authorised; video generation not run"],
  ["Projected saving if paid AI and API work moves to open source", "169 to 449 per month", "ESTIMATE", "Assumed volumes (60 videos, 100 clips, 300 images, 50k pages, 25M tokens); not measured"],
  ["Payment collection from Türkiye", "unknown", "unknown", "Unresolved prerequisite for any revenue (QA finding O4)"],
];

type Step = [string, string, string, string];
const E2E: Record<string, Step[]> = {
  "D: tool research": [
    ["D1", "Candidates and GitHub metadata", "PASS", "tools/discovery/repos.txt"],
    ["D2", "Registry written, 42 entries", "PASS", "tools/REGISTRY.md"],
    ["D3", "Box tests with reports", "PASS", "tools/tests/*-2026-12-08.md"],
    ["D4", "Installation guides", "PASS", "tools/discovery/INSTALLATION_GUIDES"],
    ["D5", "QA reproduction", "PASS", "qa/tool-claims-review.md (WER reproduced only with cpu_threads=1)"],
    ["D6", "Report to CEO recorded", "PASS", "handoff HO-20261208-06"],
    ["D7", "Answer to asset-sourcing question", "PASS", "company/handoffs/HO-20261208-03.json; tools/REGISTRY.md"],
  ],
  "E to C: opportunity to MVP": [
    ["E1", "Pipeline scored, 10 ideas", "PASS", "opportunities/PIPELINE.md"],
    ["E2", "Brief for top idea", "PASS", "opportunities/briefs/sayfa-degisim-izleyici.md"],
    ["E3", "QA review of pipeline", "PASS", "qa/opportunity-pipeline-review.md"],
    ["C1", "MVP spec handed over", "PASS", "opportunities/handoffs/ and HO-20261208-01"],
    ["C2", "Receiver acted on the spec", "PASS", "builds/sayfa-degisim-izleyici/ newer than spec"],
    ["C3", "Code and tests, reproduced by QA", "PASS", "qa log: 79 tests passed (not re-run here)"],
    ["C4", "QA review (preliminary)", "PASS", "qa/sayfa-degisim-izleyici-review.md"],
    ["C5", "Live acceptance on deployed worker", "FAIL", "deploy/live-phaseA2.log: AC1 failed twice, 2 of 4 passed"],
    ["C6", "Task DONE and catalogued", "PENDING", "T-005 in progress; no catalog row"],
    ["C7", "QA final review", "PENDING", "current review is preliminary"],
    ["C8", "Owner approval for launch", "PENDING", "not requested"],
  ],
  "A: YouTube pilot": [
    ["A1", "Pilot brief", "PASS", "youtube-network/PILOT_BRIEF_CH1.md"],
    ["A2", "Brief handed to Klip Ustası", "PASS", "handoff HO-20261208-02 (sent; acceptance not evidenced)"],
    ["A3", "Full script", "PASS", "scripts/ch1/south-sea-bubble.md"],
    ["A4", "Fact-check sources", "PASS", "pilot-ch1/factcheck/"],
    ["A5", "SEO package", "PASS", "seo/south-sea-bubble.md"],
    ["A6", "Thumbnails with SEO text", "PASS", "thumbnails/south-sea-bubble/concept_1-3.png"],
    ["A7", "QA light review", "PASS", "qa/pilot-ch1-package-review.md"],
    ["A8", "Production by Klip Ustası", "PENDING", "no video or job file for this pilot"],
    ["A9", "Owner approval to publish", "PENDING", "not requested"],
  ],
};

const QA: string[][] = [
  ["hq-status", "PASS-WITH-ISSUES"],
  ["Tool claims (Araç Kaşifi)", "PASS-WITH-ISSUES"],
  ["Sayfa Değişim İzleyici MVP", "PASS-WITH-ISSUES (preliminary)"],
  ["Niche portfolio", "PASS-WITH-ISSUES"],
  ["Opportunity pipeline", "PASS-WITH-ISSUES"],
  ["Pilot package (script, SEO, thumbnails)", "PASS-WITH-ISSUES"],
  ["Revenue", "n/a (no real revenue exists)"],
];

function taskTone(s: string): "success" | "warning" | undefined {
  if (s === "done") return "success";
  if (s === "in progress") return "warning";
  return undefined;
}

export default function App() {
  const [filter, setFilter] = useState<string>("all");
  const [wf, setWf] = useState<string>("D: tool research");
  const shown = TASKS.filter((t) => filter === "all" || t[3] === filter);
  const steps = E2E[wf];
  return (
    <Page
      title="AI-HQ Operations Dashboard"
      summary="State of the 15-agent team: tasks, approvals waiting on you, handoffs, assets, costs and end-to-end workflow tests. Snapshot, not live."
      width="wide"
    >
      <Callout lead={"LAST_UPDATED " + LAST_UPDATED} tone="info">
        This Page is a static snapshot. To refresh it, run builds/hq-dashboard/hq_dashboard.py in /workspace/ai-hq (it writes reports/DASHBOARD.html and dashboard-data.json), then ask for the Page to be updated.
      </Callout>

      <Metrics
        metrics={[
          { value: "34", label: "Tasks in registry" },
          { value: "22", label: "Done" },
          { value: "11", label: "In progress" },
          { value: "5", label: "Approvals waiting on you" },
          { value: "9", label: "Handoff records" },
          { value: "42", label: "Tools in registry" },
          { value: "10", label: "Ideas scored" },
        ]}
      />

      <TableOfContents
        items={[
          { label: "Active projects", id: "projects" },
          { label: "Pending approvals", id: "approvals" },
          { label: "Agent status", id: "agents" },
          { label: "Tasks", id: "tasks" },
          { label: "Failed work", id: "failed" },
          { label: "Handoffs", id: "handoffs" },
          { label: "Generated assets", id: "assets" },
          { label: "Research findings", id: "research" },
          { label: "Estimated costs", id: "costs" },
          { label: "End-to-end workflow tests", id: "e2e" },
        ]}
      />

      <Section id="projects" heading="Active projects">
        <Table
          columns={["Project", "Workflow", "Status", "Tasks done"]}
          rows={PROJECTS.map((p) => [p[0], p[1], { text: p[2], tone: p[2] === "done" ? "success" : "warning" }, p[3]])}
        />
      </Section>

      <Section id="approvals" heading="Pending approvals">
        <Table columns={["Item", "Gate", "Count or note"]} rows={APPROVALS} />
        <Text>Nothing here is published, sent, deployed or created until you approve it. The registry has no NEEDS-APPROVAL rows right now; these five come from the CEO's list.</Text>
      </Section>

      <Section id="agents" heading="Agent status">
        <Table
          columns={["Agent", "Role", "State", "Last activity (TSİ)", "Source"]}
          rows={AGENTS.map((a) => [a[0], a[1], { text: a[2], tone: a[2] === "active" ? "success" : a[2] === "silent" ? "warning" : undefined }, a[3], a[4]])}
        />
        <Text>Last activity is the newest PROGRESS line, task update or handoff update. Two PROGRESS entries carry times later than the box clock, so treat them as approximate. Support agents work outside the shared folder and are read from file timestamps only.</Text>
      </Section>

      <Section
        id="tasks"
        heading="Tasks"
        actions={<Segmented options={["all", "done", "in progress", "open", "waiting"]} value={filter} onChange={(v: string) => setFilter(v)} />}
      >
        <Table
          columns={["ID", "Task", "Owner", "Status", "QA verdict"]}
          rows={shown.map((t) => [t[0], t[1], t[2], { text: t[3], tone: taskTone(t[3]) }, t[4]])}
        />
      </Section>

      <Section id="failed" heading="Failed work">
        <Table
          columns={["Where", "What failed", "Evidence"]}
          rows={[
            [{ text: "E2E step C5", tone: "danger" }, "Live acceptance of the deployed MVP: first cron check came later than 2 minutes in both runs (AC1)", "builds/sayfa-degisim-izleyici/deploy/live-phaseA2.log"],
            [{ text: "Tool test", tone: "danger" }, "Kokoro Turkish voice: no Turkish voice, output garbled", "tools/tests/kokoro-2026-12-08.md"],
          ]}
        />
        <Text>The task registry has zero FAILED rows. The builder is still working on the MVP, so C5 is a mid-work failure, not a final verdict.</Text>
      </Section>

      <Section id="handoffs" heading="Handoffs">
        <Table columns={["Record", "Workflow", "From and to", "Task", "Status"]} rows={HANDOFFS.map((h) => [h[0], h[1], h[2], h[3], { text: h[4], tone: h[4] === "completed" ? "success" : "warning" }])} />
        <Text>Backfilled by the CEO from files on disk. Native messages were verified working today, but their text is not stored, so only the files they point to count as evidence.</Text>
      </Section>

      <Section id="assets" heading="Generated assets">
        <Grid columns={2}>
          <Bars bars={IMAGE_FOLDERS} />
          <Table columns={["Kind", "Count"]} rows={[["Images", "1382"], ["Videos", "10"], ["Audio", "33"]]} />
        </Grid>
        <Table columns={["Kind", "Video and audio files"]} rows={MEDIA} />
      </Section>

      <Section id="research" heading="Research findings">
        <Table columns={["File", "What it holds"]} rows={RESEARCH} />
      </Section>

      <Section id="costs" heading="Estimated costs">
        <Table columns={["Item", "USD", "Kind", "Note"]} rows={COSTS.map((c) => [c[0], c[1], { text: c[2], tone: c[2] === "ESTIMATE" ? "warning" : undefined }, c[3]])} />
      </Section>

      <Section
        id="e2e"
        heading="End-to-end workflow tests"
        actions={<Segmented options={["D: tool research", "E to C: opportunity to MVP", "A: YouTube pilot"]} value={wf} onChange={(v: string) => setWf(v)} />}
      >
        <Table
          columns={["Step", "What", "Result", "Evidence"]}
          rows={steps.map((s) => [s[0], s[1], { text: s[2], tone: s[2] === "PASS" ? "success" : s[2] === "FAIL" ? "danger" : "warning" }, s[3]])}
        />
        <Text>Totals over 27 steps: 21 PASS, 5 PENDING, 1 FAIL. A step passes only when its evidence file exists. Details: company/E2E_TEST_RESULTS.md.</Text>
        <Table columns={["QA review", "Verdict"]} rows={QA} />
      </Section>
    </Page>
  );
}
