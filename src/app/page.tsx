/* ============================================================
   AtelierOS · Manifestation Dashboard
   Luminous Depth theme — Magenta #E84AE8 · Chrome · Gold
   ============================================================ */

import { AuthBar } from "./auth-bar";

// ─── Data ────────────────────────────────────────────────────
const quickStats = [
  { label: "Active Collections", value: "6", delta: "+2", color: "magenta" },
  { label: "Muse Signals",     value: "147", delta: "+23", color: "gold" },
  { label: "Works in Progress",value: "12", delta: "-3", color: "chrome" },
  { label: "Templates Synth",  value: "89%", delta: "+4%", color: "magenta" },
];

const pipeline = [
  { stage: "Signal Intake",   items: 34, color: "bg-magenta/20 text-magenta border-magenta/30" },
  { stage: "Pattern Weave",   items: 18, color: "bg-chrome/20 text-chrome border-chrome/30" },
  { stage: "Concept Forge",   items: 9,  color: "bg-gold/20 text-gold border-gold/30" },
  { stage: "Manifestation",   items: 4,  color: "bg-magenta/30 text-magenta-light border-magenta/40" },
];

const recentSignals = [
  { platform: "TikTok",   trend: "#cyberdenim",      velocity: "+340%", sentiment: 92 },
  { platform: "IG",       trend: "neon graffiti",     velocity: "+210%", sentiment: 85 },
  { platform: "Pinterest",trend: "chromecore nails",  velocity: "+175%", sentiment: 78 },
  { platform: "Reddit",   trend: "deconstruct-fit",   velocity: "+95%",  sentiment: 88 },
];

const atelierProjects = [
  { name: "NEON//DENIM",          phase: "Prototype",  progress: 72, lead: "Aiko" },
  { name: "CHROME//NAILS",        phase: "Pattern",    progress: 45, lead: "Marcus" },
  { name: "VOID//TEXTURES",       phase: "Research",   progress: 30, lead: "Zara" },
  { name: "GOLD//FRINGE",         phase: "Finalize",   progress: 88, lead: "Aiko" },
];

// ─── Utility components ──────────────────────────────────────
function Sparkline({ points, color }: { points: number[]; color: string }) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  const w = 80;
  const h = 28;
  const pts = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * w;
      const y = h - ((p - min) / range) * (h - 4) - 2;
      return `${x},${y}`;
    })
    .join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-7" preserveAspectRatio="none">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────
function Sidebar() {
  const navItems = [
    { icon: "◆", label: "Dashboard",    active: true },
    { icon: "◈", label: "Muse Feed",    active: false },
    { icon: "◇", label: "Collections",  active: false },
    { icon: "○", label: "Pattern Lab",  active: false },
    { icon: "▽", label: "Archive",      active: false },
  ];
  return (
    <aside className="w-56 shrink-0 flex flex-col border-r border-chrome/10 bg-surface/50">
      {/* Brand */}
      <div className="h-16 flex items-center gap-2.5 px-5 border-b border-chrome/10">
        <span className="text-magenta text-xl">◈</span>
        <span className="shimmer-text text-sm font-semibold tracking-widest uppercase">
          AtelierOS
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 space-y-1 px-3">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
              item.active
                ? "bg-magenta/10 text-magenta border border-magenta/20 shadow-[inset_0_0_12px_rgba(232,74,232,0.06)]"
                : "text-chrome/60 hover:text-chrome hover:bg-surface-raised/50 border border-transparent"
            }`}
          >
            <span className="w-4 text-center">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      {/* Auth footer */}
      <AuthBar />
    </aside>
  );
}

// ─── Quick Stats Row ──────────────────────────────────────────
function StatCard({ label, value, delta, color }: { label: string; value: string; delta: string; color: string }) {
  const accentMap: Record<string, { bar: string; text: string; spark: string }> = {
    magenta: { bar: "bg-magenta", text: "text-magenta", spark: "#E84AE8" },
    gold:    { bar: "bg-gold",    text: "text-gold",    spark: "#D4AF37" },
    chrome:  { bar: "bg-chrome",  text: "text-chrome",  spark: "#B0B8C4" },
  };
  const a = accentMap[color] ?? accentMap.chrome;
  const pts = Array.from({ length: 8 }, () => Math.floor(Math.random() * 40 + 10));

  return (
    <div className="glass-chrome rounded-xl p-4 flex flex-col gap-2 transition-all duration-300 glass-chrome-hover">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-chrome/50 uppercase tracking-wider">{label}</span>
        <span className={`text-xs font-bold ${a.text}`}>{delta}</span>
      </div>
      <span className="text-2xl font-bold text-chrome-light">{value}</span>
      <Sparkline points={pts} color={a.spark} />
      <div className={`h-0.5 w-full rounded-full bg-chrome/10 overflow-hidden`}>
        <div className={`h-full rounded-full ${a.bar} w-[65%]`} />
      </div>
    </div>
  );
}

// ─── Pipeline Funnel ─────────────────────────────────────────
function PipelineSection() {
  const maxItems = pipeline[0].items;
  return (
    <div className="glass-chrome rounded-xl p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-chrome-light tracking-wider uppercase">Creative Pipeline</h2>
        <span className="text-xs text-chrome/40">65 total</span>
      </div>
      <div className="divider-chrome" />
      <div className="space-y-3">
        {pipeline.map((stage) => {
          const pct = (stage.items / maxItems) * 100;
          return (
            <div key={stage.stage} className="flex items-center gap-3">
              <span className={`text-[10px] font-semibold uppercase tracking-wider w-28 shrink-0 ${stage.color.split(" ")[1]}`}>
                {stage.stage}
              </span>
              <div className="flex-1 h-2 rounded-full bg-chrome/8 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${stage.color.split(" ")[0]}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="text-xs text-chrome/50 w-6 text-right font-mono">{stage.items}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Signal Feed ─────────────────────────────────────────────
function SignalFeed() {
  return (
    <div className="glass-chrome rounded-xl p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-chrome-light tracking-wider uppercase">Muse Signal Feed</h2>
        <span className="text-[10px] text-magenta/70 bg-magenta/10 px-2 py-0.5 rounded-full font-medium">LIVE</span>
      </div>
      <div className="divider-chrome" />
      <div className="space-y-2.5">
        {recentSignals.map((s) => (
          <div key={s.trend} className="flex items-center justify-between py-2 px-3 rounded-lg bg-surface-raised/40 border border-chrome/5">
            <div className="flex items-center gap-3">
              <span className={`w-1.5 h-1.5 rounded-full ${s.sentiment > 80 ? "bg-magenta" : "bg-gold"}`} />
              <div>
                <span className="text-sm font-medium text-chrome">{s.trend}</span>
                <span className="text-[10px] text-chrome/40 ml-2">{s.platform}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-gold-light">{s.velocity}</span>
              <span className={`text-[10px] font-mono ${s.sentiment > 80 ? "text-magenta" : "text-chrome/50"}`}>
                {s.sentiment}%
              </span>
            </div>
          </div>
        ))}
      </div>
      <button className="w-full text-xs text-chrome/40 hover:text-magenta transition-colors py-1">
        + View all 147 signals
      </button>
    </div>
  );
}

// ─── Atelier Projects ────────────────────────────────────────
function ProjectCard({ name, phase, progress, lead }: { name: string; phase: string; progress: number; lead: string }) {
  const phaseColors: Record<string, string> = {
    Research:  "bg-chrome/15 text-chrome border-chrome/20",
    Pattern:   "bg-gold/15 text-gold border-gold/20",
    Prototype: "bg-magenta/15 text-magenta border-magenta/20",
    Finalize:  "bg-magenta/25 text-magenta-light border-magenta/30",
  };
  return (
    <div className="glass-chrome rounded-xl p-4 space-y-3 transition-all duration-300 glass-chrome-hover">
      <div className="flex items-start justify-between">
        <h3 className="text-sm font-semibold text-chrome-light">{name}</h3>
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${phaseColors[phase] ?? phaseColors["Research"]}`}>
          {phase}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex-1 h-1.5 rounded-full bg-chrome/10 overflow-hidden">
          <div className="h-full rounded-full bg-magenta" style={{ width: `${progress}%` }} />
        </div>
        <span className="text-xs font-mono text-chrome/50">{progress}%</span>
      </div>
      <div className="flex items-center justify-between text-[11px] text-chrome/40">
        <span>Lead: {lead}</span>
        <span>ETA · Wk {Math.ceil(progress / 10 + 2)}</span>
      </div>
    </div>
  );
}

function AtelierProjects() {
  return (
    <div className="glass-chrome rounded-xl p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-chrome-light tracking-wider uppercase">Active Projects</h2>
        <span className="text-[10px] text-chrome/40 bg-surface-raised px-2 py-0.5 rounded-full">4 active</span>
      </div>
      <div className="divider-chrome" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {atelierProjects.map((p) => (
          <ProjectCard key={p.name} {...p} />
        ))}
      </div>
    </div>
  );
}

// ─── Manifestation Prompt ─────────────────────────────────────
function ManifestationPrompt() {
  return (
    <div className="relative glass-chrome rounded-xl p-5 overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-magenta/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-magenta text-lg">◆</span>
          <span className="text-xs font-semibold text-magenta uppercase tracking-widest">Manifestation Prompt</span>
        </div>
        <p className="text-sm text-chrome/60 leading-relaxed">
          <span className="shimmer-text font-medium">Today's intention:</span>{" "}
          The streets are speaking in chrome reflections and neon denim.{" "}
          Translate the signal noise into a textured narrative —{" "}
          <span className="text-magenta-light">raw, layered, undeniable.</span>
        </p>
        <div className="flex items-center gap-3 pt-1">
          <button className="text-xs font-semibold text-void bg-gold hover:bg-gold-light transition-colors px-4 py-1.5 rounded-lg">
            Manifest
          </button>
          <button className="text-xs text-chrome/40 hover:text-chrome transition-colors">
            Regenerate
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main Dashboard ──────────────────────────────────────────
export default function Dashboard() {
  return (
    <>
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-8 border-b border-chrome/10 bg-surface/30">
          <div>
            <h1 className="text-base font-semibold text-chrome-light">Manifestation Dashboard</h1>
            <p className="text-[11px] text-chrome/40">Signal · Weave · Forge · Manifest</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-chrome/50 font-mono">v0.1.0</span>
            <span className="text-[10px] text-chrome/40 bg-surface-raised px-3 py-1 rounded-full border border-chrome/10">
              Luminous Depth
            </span>
          </div>
        </header>

        {/* Content */}
        <div className="p-6 space-y-6 max-w-7xl">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {quickStats.map((s) => (
              <StatCard key={s.label} {...s} />
            ))}
          </div>

          {/* Manifestation Prompt */}
          <ManifestationPrompt />

          {/* Two-column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Pipeline + Signals */}
            <div className="lg:col-span-2 space-y-6">
              <AtelierProjects />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <PipelineSection />
                <SignalFeed />
              </div>
            </div>

            {/* Right rail — insights / quick actions */}
            <div className="space-y-6">
              {/* Atelier Rhythm */}
              <div className="glass-chrome rounded-xl p-5 space-y-4">
                <h2 className="text-sm font-semibold text-chrome-light tracking-wider uppercase">Atelier Rhythm</h2>
                <div className="divider-chrome" />
                <div className="space-y-3">
                  {[
                    { time: "10:00", event: "Muse sync · daily trend pull" },
                    { time: "12:30", event: "Pattern Weave · Aiko x Marcus" },
                    { time: "15:00", event: "Concept review · all hands" },
                    { time: "17:30", event: "Signal roundup · end of day" },
                  ].map((ev) => (
                    <div key={ev.time} className="flex items-start gap-3">
                      <span className="text-[11px] font-mono text-chrome/40 w-14 shrink-0 pt-0.5">{ev.time}</span>
                      <div className="flex-1">
                        <span className="text-xs text-chrome/70">{ev.event}</span>
                        <div className="mt-1 h-px bg-chrome/8" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* System Status */}
              <div className="glass-chrome rounded-xl p-5 space-y-3">
                <h2 className="text-sm font-semibold text-chrome-light tracking-wider uppercase">System</h2>
                <div className="divider-chrome" />
                <div className="space-y-2 text-xs">
                  {[
                    { label: "Muse", status: "Ingesting", color: "bg-magenta" },
                    { label: "Pattern Engine", status: "Idle", color: "bg-chrome/50" },
                    { label: "Forge", status: "Processing 2", color: "bg-gold" },
                    { label: "Manifest API", status: "Ready", color: "bg-chrome/30" },
                  ].map((s) => (
                    <div key={s.label} className="flex items-center justify-between py-1">
                      <span className="text-chrome/50">{s.label}</span>
                      <div className="flex items-center gap-2">
                        <span className={`inline-block w-1.5 h-1.5 rounded-full ${s.color}`} />
                        <span className="text-chrome/70">{s.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
