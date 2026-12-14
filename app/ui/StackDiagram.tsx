"use client";

// Full-stack architecture diagram that wires every skill together, animated and interactive:
// hover cards (what I built there), a "kill a worker" fault-tolerance demo, and a live log stream.
import { useEffect, useRef, useState } from "react";
import {
  siNodedotjs, siTypescript, siJavascript, siExpress, siGraphql, siNextdotjs, siNginx, siDocker, siPm2, siGit,
  siPhp, siLaravel, siCodeigniter, siRabbitmq, siMysql, siPostgresql, siElasticsearch,
} from "simple-icons";
import type { SimpleIcon } from "simple-icons";
import { stackNotes } from "@/data/profile";
import { GoogleAdsLogo, RedisLogo } from "./BrandLogos";

type Brand =
  | "node" | "ts" | "js" | "express" | "graphql" | "next" | "nginx" | "docker" | "pm2" | "git"
  | "php" | "laravel" | "codeigniter" | "rabbitmq" | "mysql" | "postgres" | "redis" | "elastic" | "googleads";

const simple: Partial<Record<Brand, SimpleIcon>> = {
  node: siNodedotjs, ts: siTypescript, js: siJavascript, express: siExpress, graphql: siGraphql,
  next: siNextdotjs, nginx: siNginx, docker: siDocker, pm2: siPm2, git: siGit, php: siPhp,
  laravel: siLaravel, codeigniter: siCodeigniter, rabbitmq: siRabbitmq, mysql: siMysql,
  postgres: siPostgresql, elastic: siElasticsearch,
};
// Brand colours too dark to see on a dark background use the text colour instead.
const inkBrands: Brand[] = ["express", "next", "pm2"];

function B({ b, x, y, size = 22, fill }: { b: Brand; x: number; y: number; size?: number; fill?: string }) {
  if (b === "googleads") return <GoogleAdsLogo x={x} y={y} size={size} />;
  if (b === "redis") return <RedisLogo x={x} y={y} size={size} />;
  const icon = simple[b]!;
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d={icon.path} fill={fill ?? (inkBrands.includes(b) ? "var(--text)" : `#${icon.hex}`)} />
    </svg>
  );
}

function Packet({ path, color, dur, begin }: { path: string; color: string; dur: number; begin: number }) {
  return (
    <g>
      {[0, 0.06, 0.12].map((lag, i) => (
        <circle key={i} r={4.5 - i * 1.2} fill={color} opacity={1 - i * 0.3}>
          {/* negative begin = already mid-flight on load, so nothing waits parked at (0,0) */}
          <animateMotion dur={`${dur}s`} begin={`${lag - begin - dur}s`} repeatCount="indefinite" path={path}
            keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.4 0 0.2 1" />
        </circle>
      ))}
    </g>
  );
}

const curve = (x1: number, y1: number, x2: number, y2: number) => {
  const m = (x2 - x1) / 2;
  return `M${x1} ${y1} C ${x1 + m} ${y1}, ${x2 - m} ${y2}, ${x2} ${y2}`;
};

// ---- layout (viewBox 1100 x 610) ----
const VB = { w: 1100, h: 610 };
const clients = [
  { y: 150, title: "Next.js app", sub: "dashboard UI", brands: ["next"] as Brand[] },
  { y: 290, title: "API clients", sub: "REST · GraphQL", brands: [] as Brand[] },
];
const CL = { x: 20, w: 150, h: 56 };
const NG = { x: 210, y: 170, w: 120, h: 150 };
const DK = { x: 358, y: 62, w: 244, h: 362 };
const services = [
  { id: "api-gateway", y: 100, title: "api-gateway", sub: "REST · auth · RBAC", brands: ["node", "express", "ts"] as Brand[] },
  { id: "graphql-api", y: 210, title: "graphql-api", sub: "queries · resolvers", brands: ["graphql", "node", "js"] as Brand[] },
  { id: "php-services", y: 320, title: "php-services", sub: "Laravel · CodeIgniter", brands: ["php", "laravel", "codeigniter"] as Brand[] },
];
const SV = { x: 378, w: 204, h: 82 };
const EX = { x: 640, y: 210, w: 110, h: 90 };
const CRON = { x: 622, y: 80, w: 146, h: 52 };
const Q = { x: 758, y: 245, w: 52, h: 20 };
const RETRY = { x: 636, y: 336, w: 150, h: 40 };
const DLQ = { x: 636, y: 400, w: 150, h: 40 };
const PM = { x: 818, y: 124, w: 154, h: 318 };
const ADS = { x: 830, y: 40, w: 130, h: 52 };
const workers = [
  { y: 158, title: "sync-worker", sub: "Ads ingestion", brands: ["node", "ts"] as Brand[], dur: 2.2 },
  { y: 260, title: "audit-worker", sub: "rules engine", brands: ["node", "js"] as Brand[], dur: 3 },
  { y: 360, title: "report-worker", sub: "PDF · email", brands: ["node", "ts"] as Brand[], dur: 2.6 },
];
const WK = { x: 830, w: 130, h: 68 };
const stores = [
  { id: "mysql", top: 58, label: "MySQL", b: "mysql" as Brand },
  { id: "postgres", top: 176, label: "PostgreSQL", b: "postgres" as Brand },
  { id: "redis", top: 294, label: "Redis", b: "redis" as Brand },
  { id: "elastic", top: 412, label: "Elasticsearch", b: "elastic" as Brand },
];
const ST = { x: 994, w: 92, h: 52, ry: 8 };
const lane = [
  { x: 60, title: "git push", b: "git" as Brand },
  { x: 270, title: "tests", b: null },
  { x: 480, title: "docker build", b: "docker" as Brand },
  { x: 690, title: "pm2 reload", b: "pm2" as Brand },
  { x: 900, title: "live", b: null },
];
const LANE_Y = 556;

// Where each hover card attaches (viewBox units): centre x, node top and bottom.
const anchors: Record<string, { x: number; top: number; bottom: number }> = {
  next: { x: 95, top: 150, bottom: 206 },
  nginx: { x: 270, top: 170, bottom: 320 },
  "api-gateway": { x: 480, top: 100, bottom: 182 },
  "graphql-api": { x: 480, top: 210, bottom: 292 },
  "php-services": { x: 480, top: 320, bottom: 402 },
  cron: { x: 695, top: 80, bottom: 132 },
  rabbitmq: { x: 695, top: 210, bottom: 300 },
  retry: { x: 711, top: 336, bottom: 440 },
  googleads: { x: 895, top: 40, bottom: 92 },
  workers: { x: 895, top: 124, bottom: 442 },
  mysql: { x: 1040, top: 50, bottom: 118 },
  postgres: { x: 1040, top: 168, bottom: 236 },
  redis: { x: 1040, top: 286, bottom: 354 },
  elastic: { x: 1040, top: 404, bottom: 472 },
  cicd: { x: 550, top: 516, bottom: 596 },
};

// ---- incident simulation + logs ----
type Phase = "ok" | "down" | "restarting" | "recovered";
type Log = { id: number; t: string; text: string; lvl: "info" | "warn" | "err" | "ok" };

const rnd = (a: number, b: number) => Math.floor(a + Math.random() * (b - a + 1));
const tenant = () => `tenant_${rnd(11, 64)}`;
const normalLogs: ((syncUp: boolean) => string | null)[] = [
  () => `[api-gateway] 200 GET /api/v1/campaigns ${rnd(12, 48)}ms ${tenant()}`,
  (up) => (up ? `[sync-worker] synced ${rnd(800, 15000).toLocaleString("en-US")} rows · ${tenant()} · ${(rnd(8, 30) / 10).toFixed(1)}s` : null),
  () => `[audit-worker] ${rnd(3, 18)} issues found · account ${rnd(100, 999)}-${rnd(100, 999)}-${rnd(1000, 9999)}`,
  () => `[report-worker] weekly-report.pdf emailed → ${tenant()}`,
  () => `[rabbitmq] queue ads.sync depth=${rnd(0, 40)} consumers=3`,
  () => `[redis] cache hit ratio ${rnd(88, 99)}% · ${rnd(2, 9)}k keys`,
  () => `[graphql-api] query AccountOverview ${rnd(18, 60)}ms ${tenant()}`,
  () => `[nginx] upstream api-gateway healthy (3/3) · ${rnd(120, 480)} req/s`,
  (up) => (up ? `[google-ads] GAQL campaign_budget fetched · quota ${rnd(20, 70)}% used` : null),
];

export function StackDiagram() {
  const [phase, setPhase] = useState<Phase>("ok");
  const [retrying, setRetrying] = useState(false);
  const [dlqFlow, setDlqFlow] = useState(false);
  const [dlq, setDlq] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [hover, setHover] = useState<string | null>(null);
  const [logs, setLogs] = useState<Log[]>([]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const phaseRef = useRef<Phase>("ok");
  const logId = useRef(0);
  // Mobile: the diagram scrolls sideways. Hide the swipe hint once the user has scrolled,
  // and drop the right-edge fade when they reach the end.
  const [swiped, setSwiped] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    if (el.scrollLeft > 24) setSwiped(true);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  };

  const push = (text: string, lvl: Log["lvl"] = "info") => {
    const d = new Date();
    const t = [d.getHours(), d.getMinutes(), d.getSeconds()].map((n) => String(n).padStart(2, "0")).join(":");
    setLogs((l) => [...l.slice(-6), { id: logId.current++, t, text, lvl }]);
  };

  useEffect(() => {
    push("[elasticsearch] connected · streaming logs from 9 services", "ok");
    const iv = setInterval(() => {
      const up = phaseRef.current === "ok" || phaseRef.current === "recovered";
      let line: string | null = null;
      while (!line) line = normalLogs[rnd(0, normalLogs.length - 1)](up);
      push(line);
    }, 1300);
    return () => {
      clearInterval(iv);
      timers.current.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const go = (p: Phase) => { phaseRef.current = p; setPhase(p); };
  const at = (ms: number, fn: () => void) => timers.current.push(setTimeout(fn, ms));

  const killWorker = () => {
    if (phase === "down" || phase === "restarting") return;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    go("down");
    setAttempt(1);
    push("[pm2] sync-worker exited with code 1 (SIGKILL)", "err");
    at(400, () => { setRetrying(true); push("[rabbitmq] nack ads.sync msg#8812 → retry queue (attempt 1/3)", "warn"); });
    at(1400, () => { setAttempt(2); push("[rabbitmq] retry msg#8812 (attempt 2/3) · backoff 2s", "warn"); });
    at(2300, () => { setAttempt(3); push("[rabbitmq] retry msg#8812 (attempt 3/3) · backoff 4s", "warn"); });
    at(3000, () => { setDlqFlow(true); setDlq((n) => n + 1); push("[rabbitmq] max retries reached → dead-letter queue", "err"); });
    at(3400, () => push("[audit-worker] picked up ads.sync jobs · rebalanced consumers=2", "info"));
    at(4200, () => { go("restarting"); setDlqFlow(false); push("[pm2] restarting sync-worker (restart 1/10)", "warn"); });
    at(6200, () => {
      go("recovered");
      setRetrying(false);
      setAttempt(0);
      push("[pm2] sync-worker online ✓ pid 48213", "ok");
    });
    at(6900, () => { setDlq(0); push("[rabbitmq] dead-letter msg#8812 replayed → processed ✓", "ok"); });
  };

  const down = phase === "down" || phase === "restarting";
  const ngCy = NG.y + NG.h / 2;
  const AX = ADS.x + ADS.w - 22;
  const exCy = EX.y + EX.h / 2;

  const clientPaths = clients.map((c) => curve(CL.x + CL.w, c.y + CL.h / 2, NG.x, ngCy));
  const edgePaths = services.map((s) => curve(NG.x + NG.w, ngCy, SV.x, s.y + SV.h / 2));
  const publishPaths = services.map((s) => curve(SV.x + SV.w, s.y + SV.h / 2, EX.x, exCy));
  const cronPath = `M${CRON.x + CRON.w / 2} ${CRON.y + CRON.h} L${EX.x + EX.w / 2} ${EX.y}`;
  const consumePaths = workers.map((w) => curve(Q.x + Q.w, exCy, WK.x, w.y + WK.h / 2));
  const adsPath = `M${AX} ${ADS.y + ADS.h} L${AX} ${workers[0].y}`;
  const writes: [number, number][] = [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3]];
  const writePaths = writes.map(([w, s]) =>
    curve(WK.x + WK.w, workers[w].y + WK.h / 2, ST.x, stores[s].top + ST.h / 2 + 4));
  const lanePath = `M${lane[0].x + 75} ${LANE_Y} L${lane[lane.length - 1].x + 75} ${LANE_Y}`;
  const toRetry = `M${Q.x + Q.w / 2 + 6} ${Q.y + Q.h} C ${Q.x + Q.w / 2 + 6} ${Q.y + 50}, ${RETRY.x + RETRY.w - 30} ${RETRY.y - 30}, ${RETRY.x + RETRY.w - 30} ${RETRY.y}`;
  const retryBack = `M${RETRY.x} ${RETRY.y + RETRY.h / 2} C ${RETRY.x - 26} ${RETRY.y + RETRY.h / 2}, ${EX.x + 26} ${EX.y + EX.h + 22}, ${EX.x + 26} ${EX.y + EX.h}`;
  const toDlq = `M${RETRY.x + RETRY.w / 2} ${RETRY.y + RETRY.h} L${DLQ.x + DLQ.w / 2} ${DLQ.y}`;

  const wires = [...clientPaths, ...edgePaths, ...publishPaths, cronPath, ...consumePaths, adsPath, ...writePaths];

  // hover handlers (tap toggles on touch screens)
  const hv = (id: string) => ({
    onMouseEnter: () => setHover(id),
    onMouseLeave: () => setHover((h) => (h === id ? null : h)),
    onClick: () => setHover((h) => (h === id ? null : id)),
    className: "s-hot",
  });

  const status = {
    ok: { cls: "ok", text: "All systems operational" },
    down: { cls: "err", text: "Incident: sync-worker crashed. Retrying, then dead-lettering" },
    restarting: { cls: "warn", text: "PM2 is restarting sync-worker…" },
    recovered: { cls: "ok", text: "Recovered automatically · no data lost" },
  }[phase];

  const tip = hover ? stackNotes[hover] : null;
  const a = hover ? anchors[hover] : null;
  const below = a ? a.top < 260 : false;
  const tipStyle: React.CSSProperties | undefined = a
    ? {
        left: `${(a.x / VB.w) * 100}%`,
        top: `${((below ? a.bottom : a.top) / VB.h) * 100}%`,
        transform: `translate(${a.x > 900 ? "-88%" : a.x < 200 ? "-12%" : "-50%"}, ${below ? "12px" : "calc(-100% - 12px)"})`,
      }
    : undefined;

  return (
    <div className="s-wrap">
      <div className="s-toolbar">
        <span className={`s-status s-status-${status.cls}`}><i />{status.text}</span>
        <button className="s-kill" onClick={killWorker} disabled={down}>
          {down ? "⏳ Recovering…" : phase === "recovered" ? "💥 Kill it again" : "💥 Kill sync-worker"}
        </button>
      </div>
      <p className="s-hint">Hover or tap any box to see what I built there · try breaking it 👆</p>

      <div className={`s-scroll-wrap ${atEnd ? "is-end" : ""}`}>
      <div className="lf-stack-scroll" onScroll={onScroll}>
        <div className="s-canvas">
          <svg className="ill ill-stack" viewBox={`0 0 ${VB.w} ${VB.h}`} role="img"
            aria-label="Architecture diagram: Next.js clients through Nginx to Dockerised Node.js, GraphQL and PHP services, events via RabbitMQ with retry and dead-letter queues to PM2 workers that sync Google Ads and write to MySQL, PostgreSQL, Redis and Elasticsearch, plus a Git to Docker to PM2 CI/CD lane">
            <defs>
              <clipPath id="sq"><rect x={Q.x + 2} y={Q.y + 2} width={Q.w - 4} height={Q.h - 4} rx="8" /></clipPath>
              <linearGradient id="sex" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ff8a3d" /><stop offset="1" stopColor="#ff5a00" />
              </linearGradient>
            </defs>

            {/* column headers */}
            {([["CLIENTS", 95], ["EDGE", 270], ["SERVICES", 480], ["BROKER", 711], ["WORKERS", 895], ["STORAGE", 1040]] as const).map(([t, x]) => (
              <text key={t} x={x} y="24" className="p-col">{t}</text>
            ))}

            {/* container frames */}
            <rect x={DK.x} y={DK.y} width={DK.w} height={DK.h} rx="16" className="s-frame s-frame-docker" />
            <B b="docker" x={DK.x + 12} y={DK.y + 8} size={20} />
            <text x={DK.x + 38} y={DK.y + 23} className="s-frame-label">docker containers</text>
            <g {...hv("workers")}>
              <rect x={PM.x} y={PM.y} width={PM.w} height={PM.h} rx="16" className="s-frame s-frame-pm2" />
              <B b="pm2" x={PM.x + 10} y={PM.y + 8} size={18} />
              <text x={PM.x + 34} y={PM.y + 22} className="s-frame-label">pm2 cluster</text>
            </g>

            {/* wires */}
            {wires.map((d, i) => {
              const dead = down && (d === consumePaths[0] || d === writePaths[0] || d === writePaths[1]);
              return (
                <g key={i}>
                  <path d={d} className={dead ? "p-wire s-wire-dead" : "p-wire"} />
                  {!dead && <path d={d} className="p-wire-flow" style={{ animationDelay: `${(i % 6) * 0.15}s` }} />}
                </g>
              );
            })}
            {[toRetry, retryBack, toDlq].map((d, i) => (
              <g key={`r${i}`}>
                <path d={d} className={`p-wire s-wire-aux ${retrying ? "on" : ""}`} />
                {retrying && <path d={d} className="p-wire-flow s-flow-warn" />}
              </g>
            ))}

            {/* packets */}
            {clientPaths.map((d, i) => <Packet key={`c${i}`} path={d} color="#5b6cff" dur={1.4} begin={i * 0.7} />)}
            {edgePaths.map((d, i) => <Packet key={`e${i}`} path={d} color="#009639" dur={1.3} begin={0.6 + i * 0.4} />)}
            {publishPaths.map((d, i) => <Packet key={`p${i}`} path={d} color="#ff6600" dur={1.5} begin={1 + i * 0.45} />)}
            <Packet path={cronPath} color="#f59e0b" dur={1.2} begin={0.3} />
            {consumePaths.map((d, i) => (down && i === 0 ? null : (
              <Packet key={`q${i}`} path={d} color="#a78bfa" dur={down ? 0.9 : 1.3} begin={1.6 + i * 0.4} />
            )))}
            {!down && <Packet path={adsPath} color="#4285F4" dur={1.1} begin={0.8} />}
            {!down && <Packet path={`M${AX} ${workers[0].y} L${AX} ${ADS.y + ADS.h}`} color="#34A853" dur={1.1} begin={1.4} />}
            {writePaths.map((d, i) => (down && i < 2 ? null : (
              <Packet key={`w${i}`} path={d} color="var(--primary-2)" dur={1.5} begin={2 + i * 0.3} />
            )))}
            {retrying && <Packet path={toRetry} color="#ef4444" dur={1} begin={0} />}
            {retrying && <Packet path={retryBack} color="#f59e0b" dur={1.1} begin={0.5} />}
            {dlqFlow && <Packet path={toDlq} color="#ef4444" dur={0.6} begin={0} />}

            {/* clients */}
            {clients.map((c, i) => (
              <g key={c.title} {...(c.brands[0] ? hv("next") : {})}>
                <g className="p-card" style={{ animationDelay: `${i * 0.4}s` }}>
                  <rect x={CL.x} y={c.y} width={CL.w} height={CL.h} rx="12" className="p-box" />
                  {c.brands[0] ? <B b={c.brands[0]} x={CL.x + 14} y={c.y + 17} /> : (
                    <text x={CL.x + 25} y={c.y + 34} className="s-glyph">{"{ }"}</text>
                  )}
                  <text x={CL.x + 48} y={c.y + 25} className="p-title">{c.title}</text>
                  <text x={CL.x + 48} y={c.y + 40} className="p-sub">{c.sub}</text>
                </g>
              </g>
            ))}

            {/* nginx */}
            <g {...hv("nginx")}>
              <g className="p-card">
                <rect x={NG.x} y={NG.y} width={NG.w} height={NG.h} rx="16" className="p-box s-nginx" />
                <B b="nginx" x={NG.x + NG.w / 2 - 16} y={NG.y + 22} size={32} />
                <text x={NG.x + NG.w / 2} y={NG.y + 82} className="p-title p-center">Nginx</text>
                <text x={NG.x + NG.w / 2} y={NG.y + 100} className="p-sub p-center">load balancer</text>
                <text x={NG.x + NG.w / 2} y={NG.y + 115} className="p-sub p-center">SSL · gzip</text>
                <rect x={NG.x + 20} y={NG.y + 126} width={NG.w - 40} height="5" rx="2.5" className="p-bar-bg" />
                <rect x={NG.x + 20} y={NG.y + 126} width={NG.w - 40} height="5" rx="2.5" className="s-lb" />
              </g>
            </g>

            {/* services */}
            {services.map((s, i) => (
              <g key={s.title} {...hv(s.id)}>
                <g className="p-card" style={{ animationDelay: `${0.2 + i * 0.35}s` }}>
                  <rect x={SV.x} y={s.y} width={SV.w} height={SV.h} rx="12" className="p-box" />
                  {s.brands.map((b, j) => <B key={b} b={b} x={SV.x + 14 + j * 30} y={s.y + 12} />)}
                  <text x={SV.x + 14} y={s.y + 54} className="p-title">{s.title}</text>
                  <text x={SV.x + 14} y={s.y + 70} className="p-sub">{s.sub}</text>
                  <circle cx={SV.x + SV.w - 14} cy={s.y + 14} r="3.5" className="p-led" style={{ animationDelay: `${i * 0.5}s` }} />
                  <text x={SV.x + SV.w - 24} y={s.y + 18} className="s-health" textAnchor="end">healthy</text>
                </g>
              </g>
            ))}

            {/* cron */}
            <g {...hv("cron")}>
              <g className="p-card" style={{ animationDelay: ".6s" }}>
                <rect x={CRON.x} y={CRON.y} width={CRON.w} height={CRON.h} rx="12" className="p-box" />
                <g transform={`translate(${CRON.x + 24} ${CRON.y + 26})`}>
                  <circle r="10" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
                  <line x1="0" y1="0" x2="0" y2="-6" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" className="p-clock-hand" />
                  <line x1="0" y1="0" x2="4" y2="0" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
                </g>
                <text x={CRON.x + 44} y={CRON.y + 24} className="p-title">Cron jobs</text>
                <text x={CRON.x + 44} y={CRON.y + 39} className="p-sub">scheduled syncs</text>
              </g>
            </g>

            {/* RabbitMQ exchange + queue */}
            <g {...hv("rabbitmq")}>
              <rect x={EX.x} y={EX.y} width={EX.w} height={EX.h} rx="18" className="p-pulse" />
              <rect x={EX.x} y={EX.y} width={EX.w} height={EX.h} rx="18" className="p-pulse p-pulse-2" />
              <g className="p-ex">
                <rect x={EX.x} y={EX.y} width={EX.w} height={EX.h} rx="18" fill="url(#sex)" />
                <B b="rabbitmq" x={EX.x + EX.w / 2 - 14} y={EX.y + 12} size={28} fill="#ffffff" />
                <text x={EX.x + EX.w / 2} y={EX.y + 62} className="p-ex-title">RabbitMQ</text>
                <text x={EX.x + EX.w / 2} y={EX.y + 78} className="p-ex-sub">exchange</text>
              </g>
              <rect x={Q.x} y={Q.y} width={Q.w} height={Q.h} rx="10" className="p-tube" />
              <g clipPath="url(#sq)">
                {["#5b6cff", "#009639", "#f59e0b", "#a78bfa", "#ff6600"].map((c, i) => (
                  <rect key={i} x={Q.x - 12} y={Q.y + 5} width="10" height="10" rx="2.5" fill={c} className="s-msg" style={{ animationDelay: `${i * 0.45}s` }} />
                ))}
              </g>
              <text x={Q.x + Q.w / 2} y={Q.y - 8} className="p-sub p-center">queue</text>
            </g>

            {/* retry + dead-letter queues */}
            <g {...hv("retry")}>
              <rect x={RETRY.x} y={RETRY.y} width={RETRY.w} height={RETRY.h} rx="10" className={`s-aux ${retrying ? "s-aux-warn" : ""}`} />
              <text x={RETRY.x + 14} y={RETRY.y + 17} className="p-title s-aux-title">retry queue</text>
              <text x={RETRY.x + 14} y={RETRY.y + 31} className="p-sub">{attempt ? `attempt ${attempt}/3 · backoff` : "exponential backoff"}</text>
              <rect x={DLQ.x} y={DLQ.y} width={DLQ.w} height={DLQ.h} rx="10" className={`s-aux ${dlq ? "s-aux-err" : ""}`} />
              <text x={DLQ.x + 14} y={DLQ.y + 17} className="p-title s-aux-title">dead-letter queue</text>
              <text x={DLQ.x + 14} y={DLQ.y + 31} className="p-sub">{dlq ? "holding for replay" : "empty"}</text>
              <circle cx={DLQ.x + DLQ.w - 16} cy={DLQ.y + 20} r="10" className={dlq ? "s-dlq-badge on" : "s-dlq-badge"} />
              <text x={DLQ.x + DLQ.w - 16} y={DLQ.y + 24} className="s-dlq-num">{dlq}</text>
            </g>

            {/* Google Ads API */}
            <g {...hv("googleads")}>
              <g className="p-card" style={{ animationDelay: ".3s" }}>
                <rect x={ADS.x} y={ADS.y} width={ADS.w} height={ADS.h} rx="12" className="p-box" />
                <B b="googleads" x={ADS.x + 12} y={ADS.y + 15} />
                <text x={ADS.x + 42} y={ADS.y + 24} className="p-title">Google Ads</text>
                <text x={ADS.x + 42} y={ADS.y + 39} className="p-sub">GAQL API</text>
              </g>
            </g>

            {/* workers */}
            {workers.map((w, i) => {
              const isDead = i === 0 && phase === "down";
              const isBoot = i === 0 && phase === "restarting";
              const takeover = i === 1 && down;
              const cls = isDead ? "s-dead" : isBoot ? "s-boot" : takeover ? "s-busy" : "";
              return (
                <g key={w.title} {...hv("workers")}>
                  <g className={`p-card ${cls}`} style={{ animationDelay: `${0.4 + i * 0.3}s` }}>
                    <rect x={WK.x} y={w.y} width={WK.w} height={WK.h} rx="12" className="p-box" />
                    {w.brands.map((b, j) => <B key={b} b={b} x={WK.x + 10 + j * 22} y={w.y + 9} size={18} />)}
                    {isDead ? (
                      <text x={WK.x + WK.w - 14} y={w.y + 22} className="s-x">✕</text>
                    ) : (
                      <circle cx={WK.x + WK.w - 14} cy={w.y + 17} r="6" className="p-spin" style={{ animationDuration: `${takeover ? 0.5 : 0.8 + i * 0.25}s` }} />
                    )}
                    <text x={WK.x + 10} y={w.y + 41} className="p-title">{w.title}</text>
                    <text x={WK.x + 10} y={w.y + 54} className={isDead ? "p-sub s-sub-err" : isBoot ? "p-sub s-sub-warn" : "p-sub"}>
                      {isDead ? "crashed · exit 1" : isBoot ? "restarting…" : takeover ? "+ ads.sync jobs" : w.sub}
                    </text>
                    <rect x={WK.x + 10} y={w.y + WK.h - 5} width={WK.w - 20} height="3" rx="1.5" className="p-bar-bg" />
                    {!isDead && (
                      <rect x={WK.x + 10} y={w.y + WK.h - 5} width={WK.w - 20} height="3" rx="1.5" className="p-bar"
                        style={{ animationDuration: `${takeover ? 1.2 : w.dur}s` }} />
                    )}
                  </g>
                </g>
              );
            })}

            {/* storage */}
            {stores.map((s, i) => {
              const rx = ST.w / 2, cx = ST.x + rx;
              return (
                <g key={s.label} {...hv(s.id)}>
                  <g className="p-card" style={{ animationDelay: `${0.5 + i * 0.25}s` }}>
                    <path d={`M${ST.x} ${s.top} v${ST.h} a${rx} ${ST.ry} 0 0 0 ${ST.w} 0 v${-ST.h}`} className="p-cyl" />
                    <ellipse cx={cx} cy={s.top + ST.h / 2} rx={rx} ry={ST.ry} className="p-cyl-line" />
                    <ellipse cx={cx} cy={s.top} rx={rx} ry={ST.ry} className="p-cyl-top" />
                    <ellipse cx={cx} cy={s.top} rx={rx} ry={ST.ry} className="p-cyl-glow" style={{ animationDelay: `${i * 0.5}s` }} />
                    <B b={s.b} x={cx - 11} y={s.top + 16} size={22} />
                    <text x={cx} y={s.top + ST.h + 26} className="p-title p-center">{s.label}</text>
                  </g>
                </g>
              );
            })}

            {/* CI/CD lane */}
            <g {...hv("cicd")}>
              <rect x="20" y={LANE_Y - 40} width="1060" height="80" rx="16" className="p-monitor" />
              <text x="36" y={LANE_Y - 22} className="s-frame-label">CI/CD</text>
              <path d={lanePath} className="p-wire" />
              <path d={lanePath} className="p-wire-flow" />
              <circle r="7" className="s-token">
                {/* 6s cycle: travel 5s (one step every 1.25s), rest 1s on "live", then restart */}
                <animateMotion dur="6s" repeatCount="indefinite" path={lanePath} keyPoints="0;1;1" keyTimes="0;0.8333;1" calcMode="linear" />
              </circle>
              {lane.map((l, i) => (
                <g key={l.title} className="s-step">
                  <rect x={l.x} y={LANE_Y - 20} width="150" height="40" rx="20" className="s-step-box" />
                  {/* Highlight runs on the same SMIL clock as the token, so it lights exactly when the token arrives. */}
                  <rect x={l.x} y={LANE_Y - 20} width="150" height="40" rx="20" className="s-step-hl" opacity="0">
                    <animate attributeName="opacity" values="1;0;0" keyTimes="0;0.15;1" dur="6s"
                      begin={`${i * 1.25 - 6}s`} repeatCount="indefinite" />
                  </rect>
                  {l.b ? <B b={l.b} x={l.x + 14} y={LANE_Y - 10} size={20} /> : l.title === "tests" ? (
                    <g transform={`translate(${l.x + 24} ${LANE_Y})`}>
                      <circle r="10" fill="#22c55e" />
                      <path d="M-4.5 0 l3 3 l6 -6" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                  ) : (
                    <circle cx={l.x + 24} cy={LANE_Y} r="6" className="p-live s-live-green" />
                  )}
                  <text x={l.x + 44} y={LANE_Y + 5} className="p-title">{l.title}</text>
                </g>
              ))}
            </g>
          </svg>

          {tip && tipStyle && (
            <div className="s-tip" style={tipStyle} role="tooltip">
              <strong>{tip.title}</strong>
              <span>{tip.text}</span>
            </div>
          )}
        </div>
      </div>
      </div>
      {/* Only shown on narrow screens, where the diagram is wider than the card. */}
      <p className={`s-swipe ${swiped ? "is-done" : ""}`} aria-hidden="true">
        <span className="s-swipe-hand">👆</span> Swipe the diagram to see more <span className="s-swipe-arrow">→</span>
      </p>

      {/* live log stream */}
      <div className="s-logs">
        <div className="s-logs-bar">
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d={siElasticsearch.path} fill={`#${siElasticsearch.hex}`} /></svg>
          <span>Elasticsearch · live logs</span>
          <i className="s-logs-dot" />
        </div>
        <ol className="s-logs-list">
          {logs.map((l) => (
            <li key={l.id} className={`s-log s-log-${l.lvl}`}>
              <span className="s-log-t">{l.t}</span> {l.text}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
