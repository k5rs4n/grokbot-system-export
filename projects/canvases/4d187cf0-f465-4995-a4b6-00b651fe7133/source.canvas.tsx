import {
  Page,
  Section,
  Text,
  Table,
  Grid,
  Status,
  Input,
  Segmented,
  Button,
  CodeBlock,
  Callout,
  useState,
  useGrokTheme,
} from "grok/canvas";
import type { CSSProperties } from "grok/canvas";

type Kind = "flow" | "snapshot";
type Dir = "higher" | "lower";

interface Week {
  key: string;
  label: string;
  range: string;
}

interface Line {
  id: string;
  name: string;
  tr: string;
  context: string;
  headline: string;
}

interface Kpi {
  id: string;
  line: string;
  name: string;
  unit: string;
  kind: Kind;
  dir: Dir;
  baseline: number | null;
  baselineLabel: string;
  asOf: string;
  target: number | null;
  basis: string;
}

type Entries = Record<string, string[]>;
type Align = "auto" | "start" | "end";

const WEEKS: Week[] = [
  { key: "w1", label: "W1", range: "7–13 Dec" },
  { key: "w2", label: "W2", range: "14–20 Dec" },
  { key: "w3", label: "W3", range: "21–27 Dec" },
  { key: "w4", label: "W4", range: "28 Dec–3 Jan" },
  { key: "w5", label: "W5", range: "4–10 Jan" },
  { key: "w6", label: "W6", range: "11–17 Jan" },
  { key: "w7", label: "W7", range: "18–24 Jan" },
  { key: "w8", label: "W8", range: "25–31 Jan" },
  { key: "w9", label: "W9", range: "1–7 Feb" },
  { key: "w10", label: "W10", range: "8–14 Feb" },
  { key: "w11", label: "W11", range: "15–21 Feb" },
  { key: "w12", label: "W12", range: "22–28 Feb" },
  { key: "w13", label: "W13", range: "1–7 Mar" },
];

const LINES: Line[] = [
  { id: "yt", name: "YouTube network", tr: "YouTube ağı", context: "10 channels planned · 0 live (8 Dec 2026)", headline: "yt_live" },
  { id: "saas", name: "SaaS · Sayfa Değişim İzleyici", tr: "Cloudflare Free · MVP sürüyor", context: "Cloudflare Free tier · MVP in progress", headline: "saas_paid" },
  { id: "dp", name: "Digital products", tr: "Dijital ürünler", context: "Ürün Atölyesi · 4 products awaiting approval", headline: "dp_listed" },
  { id: "web", name: "Website sales", tr: "Web sitesi satışı", context: "Site Avcısı · 16 demos awaiting approval · 0 emails sent", headline: "web_sent" },
  { id: "x", name: "X · @old_laik", tr: "X hesabı", context: "258 followers · 70 verified (6 Dec 2026)", headline: "x_fol" },
  { id: "cost", name: "Costs", tr: "Maliyetler", context: "AI/tool spend and open-source savings", headline: "cost_save" },
];

const KPIS: Kpi[] = [
  { id: "yt_live", line: "yt", name: "Channels live", unit: "channels", kind: "snapshot", dir: "higher", baseline: 0, baselineLabel: "0", asOf: "8 Dec", target: 3, basis: "HYPOTHESIS · launch 3 channels first (portfolio sequencing)" },
  { id: "yt_produced", line: "yt", name: "Videos produced", unit: "videos", kind: "flow", dir: "higher", baseline: 0, baselineLabel: "0", asOf: "8 Dec", target: 24, basis: "HYPOTHESIS · 3 pilot channels × 2 long videos/week from W5" },
  { id: "yt_approved", line: "yt", name: "Videos approved", unit: "videos", kind: "flow", dir: "higher", baseline: 0, baselineLabel: "0", asOf: "8 Dec", target: 18, basis: "HYPOTHESIS · about 75% of produced pass owner review" },
  { id: "yt_published", line: "yt", name: "Videos published", unit: "videos", kind: "flow", dir: "higher", baseline: 0, baselineLabel: "0", asOf: "8 Dec", target: 18, basis: "HYPOTHESIS · publishing needs owner approval" },
  { id: "yt_views", line: "yt", name: "Views", unit: "views", kind: "flow", dir: "higher", baseline: null, baselineLabel: "unknown", asOf: "8 Dec", target: null, basis: "No target · no channel data yet" },
  { id: "yt_hours", line: "yt", name: "Watch hours (public, 12 months)", unit: "hours", kind: "snapshot", dir: "higher", baseline: 0, baselineLabel: "0", asOf: "8 Dec", target: 4000, basis: "YPP eligibility threshold, not a forecast" },
  { id: "yt_subs", line: "yt", name: "Subscribers", unit: "subscribers", kind: "snapshot", dir: "higher", baseline: 0, baselineLabel: "0", asOf: "8 Dec", target: 1000, basis: "YPP eligibility threshold, not a forecast" },
  { id: "yt_rpm", line: "yt", name: "RPM (actual, YouTube Studio)", unit: "USD", kind: "snapshot", dir: "higher", baseline: null, baselineLabel: "unknown", asOf: "8 Dec", target: null, basis: "No target · planning RPM $2–10 is an estimate" },
  { id: "yt_rev", line: "yt", name: "Revenue", unit: "USD", kind: "flow", dir: "higher", baseline: 0, baselineLabel: "0", asOf: "8 Dec", target: null, basis: "No target · depends on YPP" },

  { id: "saas_signups", line: "saas", name: "Signups (waitlist)", unit: "signups", kind: "flow", dir: "higher", baseline: 0, baselineLabel: "0", asOf: "8 Dec", target: 30, basis: "HYPOTHESIS · brief GO: ≥30 waitlist signups in 14 days" },
  { id: "saas_monitors", line: "saas", name: "Active monitors", unit: "monitors", kind: "snapshot", dir: "higher", baseline: 0, baselineLabel: "0", asOf: "8 Dec", target: 10, basis: "HYPOTHESIS" },
  { id: "saas_paid", line: "saas", name: "Paid users", unit: "users", kind: "snapshot", dir: "higher", baseline: 0, baselineLabel: "0", asOf: "8 Dec", target: 3, basis: "HYPOTHESIS · brief GO: ≥3 paid pre-sales" },
  { id: "saas_mrr", line: "saas", name: "MRR", unit: "USD", kind: "snapshot", dir: "higher", baseline: 0, baselineLabel: "0", asOf: "8 Dec", target: 27, basis: "HYPOTHESIS/PROJECTION · 3 paid × $9/mo · break-even ≥ 1 paid sub on Workers Paid (PROJECTION)" },
  { id: "saas_churn", line: "saas", name: "Churn", unit: "%", kind: "snapshot", dir: "lower", baseline: null, baselineLabel: "unknown", asOf: "8 Dec", target: null, basis: "No target" },
  { id: "saas_infra", line: "saas", name: "Infra cost", unit: "USD/month", kind: "snapshot", dir: "lower", baseline: 0, baselineLabel: "0", asOf: "8 Dec", target: 0, basis: "QA: $0 within Free limits · account plan unverified · Paid $5/mo if needed" },

  { id: "dp_listed", line: "dp", name: "Products listed", unit: "products", kind: "snapshot", dir: "higher", baseline: 0, baselineLabel: "0", asOf: "8 Dec", target: 4, basis: "HYPOTHESIS · list the 4 products once approved" },
  { id: "dp_visits", line: "dp", name: "Listing visits", unit: "visits", kind: "flow", dir: "higher", baseline: null, baselineLabel: "unknown", asOf: "8 Dec", target: null, basis: "No target" },
  { id: "dp_sales", line: "dp", name: "Sales", unit: "sales", kind: "flow", dir: "higher", baseline: 0, baselineLabel: "0", asOf: "8 Dec", target: 10, basis: "HYPOTHESIS" },
  { id: "dp_rev", line: "dp", name: "Revenue", unit: "USD", kind: "flow", dir: "higher", baseline: 0, baselineLabel: "0", asOf: "8 Dec", target: 100, basis: "HYPOTHESIS · 10 sales × ~$10 (Etsy $9.99 / Gumroad $12 proposals)" },

  { id: "web_leads", line: "web", name: "Leads (demos built)", unit: "leads", kind: "snapshot", dir: "higher", baseline: 16, baselineLabel: "16", asOf: "7 Dec", target: null, basis: "No target" },
  { id: "web_approved", line: "web", name: "Emails approved", unit: "emails", kind: "flow", dir: "higher", baseline: 0, baselineLabel: "0", asOf: "8 Dec", target: 16, basis: "HYPOTHESIS · owner approves the 16 demo emails" },
  { id: "web_sent", line: "web", name: "Emails sent", unit: "emails", kind: "flow", dir: "higher", baseline: 0, baselineLabel: "0", asOf: "8 Dec", target: 16, basis: "HYPOTHESIS · only after owner approval" },
  { id: "web_replies", line: "web", name: "Replies", unit: "replies", kind: "flow", dir: "higher", baseline: 0, baselineLabel: "0", asOf: "8 Dec", target: 3, basis: "HYPOTHESIS" },
  { id: "web_deals", line: "web", name: "Deals", unit: "deals", kind: "flow", dir: "higher", baseline: 0, baselineLabel: "0", asOf: "8 Dec", target: 1, basis: "HYPOTHESIS" },
  { id: "web_rev", line: "web", name: "Revenue", unit: "TRY or USD", kind: "flow", dir: "higher", baseline: 0, baselineLabel: "0", asOf: "8 Dec", target: null, basis: "No target · no price in outreach" },

  { id: "x_fol", line: "x", name: "Followers", unit: "followers", kind: "snapshot", dir: "higher", baseline: 258, baselineLabel: "258", asOf: "6 Dec", target: 500, basis: "HYPOTHESIS" },
  { id: "x_ver", line: "x", name: "Verified followers", unit: "followers", kind: "snapshot", dir: "higher", baseline: 70, baselineLabel: "70", asOf: "6 Dec", target: null, basis: "No target · weekly summary said 71, snapshot file 70" },
  { id: "x_imp", line: "x", name: "Impressions", unit: "impressions", kind: "flow", dir: "higher", baseline: null, baselineLabel: "unknown", asOf: "8 Dec", target: null, basis: "No target" },
  { id: "x_posts", line: "x", name: "Posts approved", unit: "posts", kind: "flow", dir: "higher", baseline: null, baselineLabel: "unknown", asOf: "8 Dec", target: 21, basis: "HYPOTHESIS · 3 drafts a day, owner reviews" },

  { id: "cost_spend", line: "cost", name: "Total monthly AI/tool spend", unit: "USD/month", kind: "snapshot", dir: "lower", baseline: null, baselineLabel: "unknown", asOf: "8 Dec", target: null, basis: "No target · enter actual billing" },
  { id: "cost_save", line: "cost", name: "Savings from open-source replacements (realized)", unit: "USD/month", kind: "snapshot", dir: "higher", baseline: null, baselineLabel: "unknown", asOf: "8 Dec", target: 124, basis: "HYPOTHESIS · low end of $124–280/mo list-price estimate, not realised (QA)" },
];

const WINDOWS = [
  { value: "a", label: "W1–W4", start: 0, end: 4 },
  { value: "b", label: "W5–W8", start: 4, end: 8 },
  { value: "c", label: "W9–W13", start: 8, end: 13 },
];

function parseNum(s: string | undefined): number | null {
  if (s === undefined) return null;
  const t = s.trim().replace(/,/g, "");
  if (t === "" || t === "-" || t === ".") return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

function fmt(n: number): string {
  const r = Math.round(n * 100) / 100;
  return r.toLocaleString("en-US", { maximumFractionDigits: 2 });
}

function rowOf(entries: Entries, id: string): string[] {
  const r = entries[id];
  const out: string[] = [];
  for (let i = 0; i < WEEKS.length; i++) out.push(r && r[i] !== undefined ? r[i] : "");
  return out;
}

function lastEntered(row: string[]): number {
  for (let i = row.length - 1; i >= 0; i--) if (parseNum(row[i]) !== null) return i;
  return -1;
}

function trendSeries(kpi: Kpi, row: string[]): (number | null)[] {
  const raw = row.map((s) => parseNum(s));
  if (kpi.kind === "snapshot") return raw;
  let sum = 0;
  return raw.map((v) => {
    if (v === null) return null;
    sum += v;
    return sum;
  });
}

interface Eval {
  current: number | null;
  currentFrom: string;
  weekIdx: number;
  progress: number | null;
  expected: number | null;
}

function evaluate(kpi: Kpi, row: string[]): Eval {
  const idx = lastEntered(row);
  const series = trendSeries(kpi, row);
  let current: number | null = null;
  let from = "";
  if (idx >= 0) {
    for (let i = idx; i >= 0; i--) {
      if (series[i] !== null) {
        current = series[i];
        from = WEEKS[i].label;
        break;
      }
    }
  } else if (kpi.baseline !== null) {
    current = kpi.baseline;
    from = "baseline " + kpi.asOf;
  }
  const progress = current !== null && kpi.target !== null && kpi.target > 0 ? current / kpi.target : null;
  const expected = idx >= 0 && kpi.dir === "higher" ? (idx + 1) / WEEKS.length : null;
  return { current, currentFrom: from, weekIdx: idx, progress, expected };
}

type StatusKind = "on" | "watch" | "off" | "none" | "track";

function statusOf(kpi: Kpi, row: string[]): { kind: StatusKind; label: string } {
  const ev = evaluate(kpi, row);
  if (kpi.target === null) return { kind: "track", label: "Tracking" };
  if (ev.weekIdx < 0 || ev.current === null) return { kind: "none", label: "No weekly entry" };
  if (kpi.dir === "lower") {
    if (ev.current <= kpi.target) return { kind: "on", label: "On track" };
    if (kpi.target === 0 || ev.current <= kpi.target * 1.25) return { kind: "watch", label: "Watch" };
    return { kind: "off", label: "Off track" };
  }
  const expected = ev.expected ?? 0;
  if (expected <= 0) return { kind: "none", label: "No weekly entry" };
  const ratio = (ev.progress ?? 0) / expected;
  if (ratio >= 1) return { kind: "on", label: "On track" };
  if (ratio >= 0.7) return { kind: "watch", label: "Watch" };
  return { kind: "off", label: "Off track" };
}

function toneOf(kind: StatusKind): "success" | "warning" | "danger" | "neutral" {
  if (kind === "on") return "success";
  if (kind === "watch") return "warning";
  if (kind === "off") return "danger";
  return "neutral";
}

function Sparkline({ values, target }: { values: (number | null)[]; target: number | null }) {
  const theme = useGrokTheme();
  const w = 96;
  const h = 28;
  const pad = 3;
  const nums = values.filter((v): v is number => v !== null);
  if (nums.length === 0) {
    return <span style={{ color: theme.text.tertiary, fontSize: theme.font.caption.fontSize }}>—</span>;
  }
  const pool = target !== null && target > 0 ? nums.concat([target]) : nums;
  const min = Math.min(0, ...pool);
  const max = Math.max(...pool);
  const span = max - min || 1;
  const x = (i: number) => pad + (i * (w - pad * 2)) / Math.max(values.length - 1, 1);
  const y = (v: number) => h - pad - ((v - min) / span) * (h - pad * 2);
  const segs: string[] = [];
  let cur: string[] = [];
  values.forEach((v, i) => {
    if (v === null) {
      if (cur.length > 1) segs.push(cur.join(" "));
      cur = [];
    } else {
      cur.push(`${x(i)},${y(v)}`);
    }
  });
  if (cur.length > 1) segs.push(cur.join(" "));
  const color = theme.dataviz.categorical[0];
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Trend across 13 weeks">
      {target !== null && target > 0 ? (
        <line x1={pad} x2={w - pad} y1={y(target)} y2={y(target)} stroke={theme.dataviz.other} strokeDasharray="3 3" strokeWidth={1} />
      ) : null}
      {segs.map((p, i) => (
        <polyline key={i} points={p} fill="none" stroke={color} strokeWidth={1.75} strokeLinejoin="round" strokeLinecap="round" />
      ))}
      {values.map((v, i) => (v === null ? null : <circle key={i} cx={x(i)} cy={y(v)} r={2.2} fill={color} />))}
    </svg>
  );
}

function TrendChart({ kpi, values }: { kpi: Kpi; values: (number | null)[] }) {
  const theme = useGrokTheme();
  const W = 1200;
  const H = 340;
  const left = 72;
  const right = 150;
  const top = 24;
  const bottom = 64;
  const base = kpi.baseline;
  const nums = values.filter((v): v is number => v !== null);
  const pool = nums.concat(base !== null ? [base] : []).concat(kpi.target !== null ? [kpi.target] : []);
  const max = Math.max(1, ...pool) * 1.1;
  const min = Math.min(0, ...pool);
  const span = max - min || 1;
  const slots = WEEKS.length + 1;
  const x = (slot: number) => left + (slot * (W - left - right)) / (slots - 1);
  const y = (v: number) => top + (1 - (v - min) / span) * (H - top - bottom);
  const color = theme.dataviz.categorical[0];
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => min + f * span);
  const labelEvery = [0, 2, 4, 6, 8, 10, 12];
  const pts: { slot: number; v: number }[] = [];
  if (base !== null) pts.push({ slot: 0, v: base });
  values.forEach((v, i) => {
    if (v !== null) pts.push({ slot: i + 1, v });
  });
  const segs: string[] = [];
  let cur: string[] = [];
  let prevSlot = -2;
  pts.forEach((p) => {
    if (p.slot !== prevSlot + 1 && cur.length > 0) {
      if (cur.length > 1) segs.push(cur.join(" "));
      cur = [];
    }
    cur.push(`${x(p.slot)},${y(p.v)}`);
    prevSlot = p.slot;
  });
  if (cur.length > 1) segs.push(cur.join(" "));
  const font = theme.font.label;
  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${kpi.name} trend`} style={{ display: "block", fontFamily: theme.font.family }}>
      {ticks.map((t, i) => (
        <g key={i}>
          <line x1={left} x2={W - right} y1={y(t)} y2={y(t)} stroke={theme.border.subtle} strokeWidth={1} />
          <text x={left - 10} y={y(t) + 4} textAnchor="end" fill={theme.text.tertiary} fontSize={font.fontSize}>
            {fmt(t)}
          </text>
        </g>
      ))}
      <text x={x(0)} y={H - bottom + 26} textAnchor="middle" fill={theme.text.tertiary} fontSize={font.fontSize}>
        Base
      </text>
      <text x={x(0)} y={H - bottom + 44} textAnchor="middle" fill={theme.text.tertiary} fontSize={font.fontSize}>
        {kpi.asOf}
      </text>
      {WEEKS.map((wk, i) =>
        labelEvery.includes(i) || i === WEEKS.length - 1 ? (
          <g key={wk.key}>
            <text x={x(i + 1)} y={H - bottom + 26} textAnchor="middle" fill={theme.text.tertiary} fontSize={font.fontSize}>
              {wk.label}
            </text>
            <text x={x(i + 1)} y={H - bottom + 44} textAnchor="middle" fill={theme.text.tertiary} fontSize={font.fontSize}>
              {wk.range}
            </text>
          </g>
        ) : null,
      )}
      {kpi.target !== null && kpi.target > 0 ? (
        <g>
          <line x1={left} x2={W - right} y1={y(kpi.target)} y2={y(kpi.target)} stroke={theme.dataviz.other} strokeDasharray="6 5" strokeWidth={1.5} />
          <text x={W - right + 10} y={y(kpi.target) + 4} fill={theme.text.secondary} fontSize={font.fontSize}>
            {`90-day target ${fmt(kpi.target)}`}
          </text>
          <text x={W - right + 10} y={y(kpi.target) + 22} fill={theme.text.tertiary} fontSize={font.fontSize}>
            HYPOTHESIS
          </text>
        </g>
      ) : null}
      {segs.map((p, i) => (
        <polyline key={i} points={p} fill="none" stroke={color} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
      ))}
      {pts.map((p) => (
        <circle key={p.slot} cx={x(p.slot)} cy={y(p.v)} r={4.5} fill={color} />
      ))}
    </svg>
  );
}

function csvCell(s: string): string {
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function buildCsv(entries: Entries): string {
  const header = ["business_line", "kpi", "unit", "value_type", "direction", "baseline", "baseline_as_of", "target_90d", "target_label"]
    .concat(WEEKS.map((w) => `${w.label} ${w.range.replace(/–/g, "-")}`))
    .concat(["latest_value", "status"]);
  const lines = [header.join(",")];
  KPIS.forEach((k) => {
    const line = LINES.find((l) => l.id === k.line);
    const row = rowOf(entries, k.id);
    const ev = evaluate(k, row);
    const st = statusOf(k, row);
    const cells = [
      line ? line.name : k.line,
      k.name,
      k.unit,
      k.kind,
      k.dir,
      k.baselineLabel,
      k.asOf,
      k.target === null ? "" : String(k.target),
      k.target === null ? "none" : k.basis.startsWith("YPP") ? "YPP threshold" : "HYPOTHESIS",
    ]
      .concat(row)
      .concat([ev.current === null ? "" : String(ev.current), st.label]);
    lines.push(cells.map(csvCell).join(","));
  });
  return lines.join("\n");
}

export default function App() {
  const theme = useGrokTheme();
  const [entries, setEntries] = useState<Entries>({});
  const [lineFilter, setLineFilter] = useState<string>("all");
  const [win, setWin] = useState<string>("a");
  const [trendKpi, setTrendKpi] = useState<string>("yt_live");

  const window = WINDOWS.find((w) => w.value === win) ?? WINDOWS[0];
  const visibleWeeks = WEEKS.slice(window.start, window.end);

  const setCell = (id: string, idx: number, value: string) => {
    const cleaned = value.replace(/[^0-9.,\-]/g, "");
    setEntries((prev: Entries) => {
      const row = rowOf(prev, id);
      row[idx] = cleaned;
      return { ...prev, [id]: row };
    });
  };

  const small: CSSProperties = { color: theme.text.tertiary, fontSize: theme.font.caption.fontSize, lineHeight: theme.font.caption.lineHeight };
  const inputWrap: CSSProperties = { width: 84, marginLeft: "auto" };

  const shownLines = lineFilter === "all" ? LINES : LINES.filter((l) => l.id === lineFilter);

  const overviewRows = LINES.map((l) => {
    const k = KPIS.find((q) => q.id === l.headline) as Kpi;
    const row = rowOf(entries, k.id);
    const ev = evaluate(k, row);
    const st = statusOf(k, row);
    return [
      <span key="l">
        <span style={{ display: "block" }}>{l.name}</span>
        <span style={small}>{l.context}</span>
      </span>,
      k.name,
      <span key="c">
        {ev.current === null ? "unknown" : fmt(ev.current)}
        <span style={{ ...small, display: "block" }}>{ev.currentFrom}</span>
      </span>,
      k.target === null ? "—" : `${fmt(k.target)} · HYPOTHESIS`,
      <Sparkline key="s" values={trendSeries(k, row)} target={null} />,
      <Status key="st" tone={toneOf(st.kind)}>{st.label}</Status>,
    ];
  });

  const columns = ["KPI", "Baseline", "90-day target · HYPOTHESIS"]
    .concat(visibleWeeks.map((w) => `${w.label} · ${w.range}`))
    .concat(["Trend", "Status"]);

  const selected = KPIS.find((k) => k.id === trendKpi) ?? KPIS[0];
  const selectedRow = rowOf(entries, selected.id);

  return (
    <Page
      width="full"
      title="Weekly KPI Dashboard"
      summary="Weekly actuals for six business lines, W1 (7–13 Dec 2026) to W13 (1–7 Mar 2027). Type each week's value in the table; targets are HYPOTHESIS, not forecasts. Haftalık KPI panosu."
    >
      <Section
        id="overview"
        heading="Business lines at a glance"
        caption="One headline KPI per line. Latest = last week entered, otherwise the dated baseline."
      >
        <Table
          columns={["Business line", "Headline KPI", "Latest", "90-day target", "Trend", "Status"]}
          rows={overviewRows}
          align={["start", "start", "end", "end", "end", "start"]}
        />
      </Section>

      <Section
        id="qa-position"
        heading="QA-checked position"
        caption="From qa/REVENUE.md (QA ve Gelir Analisti, 8 Dec 2026 08:52 TSİ). Gerçek gelir: $0."
      >
        <Table
          columns={["Item", "Figure", "Label", "QA note"]}
          rows={[
            ["Actual revenue, all business lines", "$0", <Status key="r" tone="neutral">Actual</Status>, "No channel, no listed product, 0 outreach emails sent, SaaS not launched, no payments account"],
            ["SaaS infra cost (Cloudflare)", "$0", <Status key="i" tone="neutral">Actual, within Free limits</Status>, "Account plan (Free vs Paid) not stated in any file, so unverified; Workers Paid is $5/month if needed"],
            ["Known recurring cash cost", "$0/month", <Status key="c" tone="neutral">Partial</Status>, "Subscription price, box compute and Firecrawl $/credit are unknown"],
            ["SaaS break-even, Free tier", "0 paid subscribers", <Status key="p1">PROJECTION</Status>, "No fixed cost to cover"],
            ["SaaS break-even, Workers Paid at $9–12/month", "≥ 1 paid subscriber", <Status key="p2">PROJECTION</Status>, "Before unknown processor fees and taxes; demand unvalidated"],
            ["Open-source savings $124–280/month", "Not realised", <Status key="s">ESTIMATE</Status>, "List-price avoided cost; no invoices; kept out of revenue"],
          ]}
        />
      </Section>

      <Section
        id="weekly-entry"
        heading="Weekly entry"
        caption="Haftalık gerçek değerler. Flow KPIs: count within that week. Snapshot KPIs: level at the end of that week. Leave a cell blank if not measured; blank is never read as 0."
        actions={
          <Segmented
            value={win}
            onChange={setWin}
            options={WINDOWS.map((w) => ({ value: w.value, label: w.label }))}
          />
        }
      >
        <Segmented
          value={lineFilter}
          onChange={setLineFilter}
          options={[{ value: "all", label: "All lines" }].concat(LINES.map((l) => ({ value: l.id, label: l.name })))}
        />
        {shownLines.map((l) => (
          <Section key={l.id} heading={`${l.name} · ${l.tr}`} caption={l.context}>
            <Table
              columns={columns}
              align={(["start", "end", "start"] as Align[]).concat(visibleWeeks.map((): Align => "end")).concat(["end", "start"])}
              rows={KPIS.filter((k) => k.line === l.id).map((k) => {
                const row = rowOf(entries, k.id);
                const st = statusOf(k, row);
                const kindLabel = k.kind === "flow" ? "weekly flow" : "end-of-week level";
                return [
                  <span key="n">
                    <span style={{ display: "block" }}>{k.name}</span>
                    <span style={small}>{`${k.unit} · ${kindLabel}${k.dir === "lower" ? " · lower is better" : ""}`}</span>
                  </span>,
                  <span key="b">
                    {k.baselineLabel}
                    <span style={{ ...small, display: "block" }}>{k.asOf}</span>
                  </span>,
                  <span key="t">
                    {k.target === null ? "—" : fmt(k.target)}
                    <span style={{ ...small, display: "block" }}>{k.basis}</span>
                  </span>,
                ]
                  .concat(
                    visibleWeeks.map((w, j) => {
                      const idx = window.start + j;
                      return (
                        <div key={w.key} style={inputWrap}>
                          <Input
                            value={row[idx]}
                            onChange={(v: string) => setCell(k.id, idx, v)}
                            placeholder="—"
                            type="text"
                          />
                        </div>
                      );
                    }),
                  )
                  .concat([
                    <Sparkline key="sp" values={trendSeries(k, row)} target={k.kind === "snapshot" ? k.target : k.target} />,
                    <Status key="st" tone={toneOf(st.kind)}>{st.label}</Status>,
                  ]);
              })}
            />
          </Section>
        ))}
      </Section>

      <Section
        id="trend"
        heading="Trend vs 90-day target"
        caption={selected.kind === "flow" ? "Cumulative total of weekly entries, from the baseline." : "End-of-week level, from the baseline."}
        actions={
          <Segmented
            value={selected.line}
            onChange={(v: string) => {
              const first = KPIS.find((k) => k.line === v);
              if (first) setTrendKpi(first.id);
            }}
            options={LINES.map((l) => ({ value: l.id, label: l.name }))}
          />
        }
      >
        <Segmented
          value={selected.id}
          onChange={setTrendKpi}
          options={KPIS.filter((k) => k.line === selected.line).map((k) => ({ value: k.id, label: k.name }))}
        />
        <TrendChart kpi={selected} values={trendSeries(selected, selectedRow)} />
      </Section>

      <Section id="status-rules" heading="Status rules">
        <Grid columns={2}>
          <Table
            columns={["Status", "Rule"]}
            rows={[
              [<Status key="a" tone="success">On track</Status>, "Higher-is-better: reached at least the straight-line pace to the 90-day target by the last week entered. Lower-is-better: at or below the target."],
              [<Status key="b" tone="warning">Watch</Status>, "Higher-is-better: 70–99% of pace. Lower-is-better: up to 25% above the target."],
              [<Status key="c" tone="danger">Off track</Status>, "Higher-is-better: under 70% of pace. Lower-is-better: more than 25% above the target."],
              [<Status key="d" tone="neutral">No weekly entry</Status>, "Nothing entered yet for this KPI. The dated baseline is shown but not scored."],
              [<Status key="e" tone="neutral">Tracking</Status>, "No target set; values are recorded only."],
            ]}
          />
          <Text>
            Pace for week n is n ÷ 13 of the 90-day target. Flow KPIs are scored on the running total of the weeks entered; snapshot KPIs on the latest level entered. Every target is a HYPOTHESIS or a platform threshold (YPP), never a measured result. Values typed here stay while the page is open; to keep them, copy the CSV below after each weekly update.
          </Text>
        </Grid>
      </Section>

      <Section id="csv" heading="CSV export" caption="Includes every week entered on this page. Copy it into /workspace/ai-hq/revenue/KPI_DASHBOARD.csv to keep the file in sync.">
        <CodeBlock maxHeight={320}>{buildCsv(entries)}</CodeBlock>
      </Section>
    </Page>
  );
}
