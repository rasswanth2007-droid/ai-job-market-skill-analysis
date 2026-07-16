import { useState, useEffect, useRef, useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Cell,
  ScatterChart,
  Scatter,
  ZAxis,
  ReferenceLine,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
} from "recharts";
import {
  ChevronDown,
  X,
  TrendingUp,
  IndianRupee,
  Network,
  BarChart2,
  Filter,
  RotateCcw,
  Layers,
  ArrowUpDown,
  Map,
  AlertTriangle,
  Briefcase,
  Calculator,
  Search,
  Download,
  Command,
  ArrowRight,
  GitMerge,
  Activity,
  Clock,
  Menu,
  Sparkles,
} from "lucide-react";

// ─── PALETTE ──────────────────────────────────────────────────────────────────
const SKILL_COLORS = [
  "#22d3ee",
  "#a78bfa",
  "#34d399",
  "#fb923c",
  "#f472b6",
  "#facc15",
  "#60a5fa",
  "#4ade80",
];

// ─── DATA ─────────────────────────────────────────────────────────────────────
const ALL_SKILLS = [
  { name: "Python", freq: 4821, salary: 142000 * 83 },
  { name: "SQL", freq: 4203, salary: 138000 * 83 },
  { name: "Machine Learning", freq: 3891, salary: 156000 * 83 },
  { name: "TensorFlow", freq: 2940, salary: 161000 * 83 },
  { name: "PyTorch", freq: 2756, salary: 163000 * 83 },
  { name: "Docker", freq: 2634, salary: 148000 * 83 },
  { name: "AWS", freq: 2519, salary: 153000 * 83 },
  { name: "LangChain", freq: 1873, salary: 172000 * 83 },
  { name: "RAG", freq: 1654, salary: 168000 * 83 },
  { name: "NLP", freq: 1521, salary: 157000 * 83 },
  { name: "Spark", freq: 1342, salary: 145000 * 83 },
  { name: "Kubernetes", freq: 1289, salary: 151000 * 83 },
  { name: "Scala", freq: 987, salary: 147000 * 83 },
  { name: "Tableau", freq: 921, salary: 129000 * 83 },
  { name: "Power BI", freq: 854, salary: 124000 * 83 },
];

const SKILL_COLOR_MAP: Record<string, string> = {};
ALL_SKILLS.forEach((s, i) => {
  SKILL_COLOR_MAP[s.name] = SKILL_COLORS[i % SKILL_COLORS.length];
});

const TREND_DATA = [
  { year: "2020", Python: 2100, SQL: 2300, "Machine Learning": 1200, LangChain: 0, RAG: 0, TensorFlow: 1400, PyTorch: 800, Docker: 900 },
  { year: "2021", Python: 2600, SQL: 2700, "Machine Learning": 1800, LangChain: 0, RAG: 0, TensorFlow: 1700, PyTorch: 1100, Docker: 1200 },
  { year: "2022", Python: 3100, SQL: 3000, "Machine Learning": 2400, LangChain: 40, RAG: 10, TensorFlow: 2100, PyTorch: 1600, Docker: 1800 },
  { year: "2023", Python: 3800, SQL: 3400, "Machine Learning": 3100, LangChain: 580, RAG: 210, TensorFlow: 2500, PyTorch: 2100, Docker: 2200 },
  { year: "2024", Python: 4400, SQL: 3900, "Machine Learning": 3600, LangChain: 1240, RAG: 890, TensorFlow: 2700, PyTorch: 2500, Docker: 2500 },
  { year: "2025", Python: 4700, SQL: 4100, "Machine Learning": 3800, LangChain: 1650, RAG: 1380, TensorFlow: 2850, PyTorch: 2680, Docker: 2600 },
  { year: "2026", Python: 4821, SQL: 4203, "Machine Learning": 3891, LangChain: 1873, RAG: 1654, TensorFlow: 2940, PyTorch: 2756, Docker: 2634 },
];

const NETWORK_NODES_DATA = ALL_SKILLS.slice(0, 15).map((s) => ({
  id: s.name,
  freq: s.freq,
}));

const NETWORK_EDGES = [
  { source: "Python", target: "Machine Learning", weight: 0.92 },
  { source: "Python", target: "TensorFlow", weight: 0.84 },
  { source: "Python", target: "PyTorch", weight: 0.81 },
  { source: "Python", target: "SQL", weight: 0.76 },
  { source: "Python", target: "Docker", weight: 0.71 },
  { source: "Python", target: "LangChain", weight: 0.68 },
  { source: "Python", target: "RAG", weight: 0.64 },
  { source: "Machine Learning", target: "TensorFlow", weight: 0.88 },
  { source: "Machine Learning", target: "PyTorch", weight: 0.85 },
  { source: "Machine Learning", target: "NLP", weight: 0.79 },
  { source: "TensorFlow", target: "PyTorch", weight: 0.73 },
  { source: "LangChain", target: "RAG", weight: 0.91 },
  { source: "RAG", target: "NLP", weight: 0.74 },
  { source: "Docker", target: "Kubernetes", weight: 0.88 },
  { source: "Docker", target: "AWS", weight: 0.76 },
  { source: "Kubernetes", target: "AWS", weight: 0.82 },
  { source: "SQL", target: "Tableau", weight: 0.69 },
  { source: "SQL", target: "Power BI", weight: 0.64 },
  { source: "Tableau", target: "Power BI", weight: 0.71 },
  { source: "AWS", target: "Spark", weight: 0.67 },
  { source: "Spark", target: "Scala", weight: 0.78 },
  { source: "NLP", target: "PyTorch", weight: 0.72 },
  { source: "Machine Learning", target: "AWS", weight: 0.61 },
  { source: "Python", target: "NLP", weight: 0.66 },
];

const COUNTRIES = ["All Countries", "United States", "United Kingdom", "Germany", "Canada", "India", "Australia", "Singapore"];
const EXPERIENCE_LEVELS = ["All Levels", "Entry Level", "Mid Level", "Senior", "Lead / Principal", "Executive"];
const INDUSTRIES = ["All Industries", "Technology", "Finance", "Healthcare", "Retail", "Manufacturing", "Consulting", "Research"];

const RADAR_DATA = {
  "ML Engineer": [
    { subject: 'Python', A: 100 }, { subject: 'PyTorch', A: 90 }, { subject: 'AWS', A: 80 }, { subject: 'Docker', A: 70 }, { subject: 'SQL', A: 50 }, { subject: 'RAG', A: 60 }
  ],
  "Data Analyst": [
    { subject: 'SQL', A: 100 }, { subject: 'Tableau', A: 90 }, { subject: 'Python', A: 70 }, { subject: 'Power BI', A: 85 }, { subject: 'AWS', A: 40 }, { subject: 'Spark', A: 30 }
  ],
  "Data Scientist": [
    { subject: 'Python', A: 100 }, { subject: 'Machine Learning', A: 95 }, { subject: 'SQL', A: 80 }, { subject: 'Spark', A: 60 }, { subject: 'NLP', A: 75 }, { subject: 'TensorFlow', A: 70 }
  ]
};

const TOP_COUNTRIES = [
  { name: "United States", pct: 45 },
  { name: "United Kingdom", pct: 15 },
  { name: "Germany", pct: 10 },
  { name: "India", pct: 8 },
  { name: "Canada", pct: 5 }
];

const PREREQ_PATHS: Record<string, string[]> = {
  "LangChain": ["Python", "NLP", "Machine Learning", "LangChain"],
  "RAG": ["Python", "SQL", "Machine Learning", "RAG"],
  "TensorFlow": ["Python", "Machine Learning", "TensorFlow"],
  "PyTorch": ["Python", "Machine Learning", "PyTorch"],
  "AWS": ["Linux", "Docker", "AWS"],
  "Kubernetes": ["Linux", "Docker", "AWS", "Kubernetes"],
};

const ANOMALIES = [
  { id: 1, role: "Data Scientist", skill: "Excel", level: "Senior", salary: 380000 * 83, expected: 120000 * 83, z: 4.2 },
  { id: 2, role: "ML Engineer", skill: "COBOL", level: "Entry", salary: 250000 * 83, expected: 85000 * 83, z: 3.8 },
  { id: 3, role: "AI Researcher", skill: "RAG", level: "Mid", salary: 60000 * 83, expected: 155000 * 83, z: -3.1 },
];

// ─── FORCE SIMULATION (synchronous, runs once at module load) ────────────────
type SimNode = { id: string; freq: number; x: number; y: number; vx: number; vy: number };

function computeLayout(w: number, h: number): SimNode[] {
  const n = NETWORK_NODES_DATA.length;
  const nodes: SimNode[] = NETWORK_NODES_DATA.map((d, i) => {
    const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
    const radius = Math.min(w, h) * 0.32;
    return { id: d.id, freq: d.freq, x: w / 2 + Math.cos(angle) * radius, y: h / 2 + Math.sin(angle) * radius, vx: 0, vy: 0 };
  });

  const pad = 55;
  for (let tick = 0; tick < 300; tick++) {
    const alpha = Math.max(0.005, 1 - tick / 300);

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[j].x - nodes[i].x || 0.1;
        const dy = nodes[j].y - nodes[i].y || 0.1;
        const dist2 = dx * dx + dy * dy;
        const dist = Math.sqrt(dist2) || 0.1;
        const force = (4500 / dist2) * alpha;
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;
        nodes[i].vx -= fx; nodes[i].vy -= fy;
        nodes[j].vx += fx; nodes[j].vy += fy;
      }
    }

    for (const edge of NETWORK_EDGES) {
      const a = nodes.find((n) => n.id === edge.source);
      const b = nodes.find((n) => n.id === edge.target);
      if (!a || !b) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.sqrt(dx * dx + dy * dy) || 0.1;
      const target = 110 + edge.weight * 30;
      const force = ((dist - target) / dist) * 0.25 * edge.weight * alpha;
      a.vx += dx * force; a.vy += dy * force;
      b.vx -= dx * force; b.vy -= dy * force;
    }

    const cx = w / 2, cy = h / 2;
    for (const n of nodes) {
      n.vx += (cx - n.x) * 0.015 * alpha;
      n.vy += (cy - n.y) * 0.015 * alpha;
      n.vx *= 0.78; n.vy *= 0.78;
      n.x += n.vx; n.y += n.vy;
      n.x = Math.max(pad, Math.min(w - pad, n.x));
      n.y = Math.max(pad, Math.min(h - pad, n.y));
    }
  }

  return nodes;
}

// Pre-compute at module load time so the network renders immediately
const PRECOMPUTED_NODES = computeLayout(1000, 490);

// ─── SHARED UI COMPONENTS ────────────────────────────────────────────────────
function FilterDropdown({ label, options, value, onChange }: {
  label: string; options: string[]; value: string; onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const isActive = value !== options[0];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all border ${
          isActive
            ? "bg-cyan-400/10 border-cyan-400/30 text-cyan-300"
            : "bg-white/5 border-white/8 text-[#9090a8] hover:border-white/15 hover:text-white"
        }`}
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        <span className="text-[9px] font-medium uppercase tracking-widest opacity-50" style={{ fontFamily: "'DM Mono', monospace" }}>{label}</span>
        <span className="truncate max-w-[110px]">{isActive ? value : "All"}</span>
        <ChevronDown size={11} className={`shrink-0 transition-transform duration-150 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="absolute top-full mt-1.5 left-0 z-50 min-w-[180px] rounded-lg border shadow-2xl overflow-hidden"
          style={{ background: "#16161e", borderColor: "rgba(255,255,255,0.1)", boxShadow: "0 20px 60px rgba(0,0,0,0.8)" }}>
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => { onChange(opt); setOpen(false); }}
              className={`block w-full text-left px-3 py-2 text-xs transition-colors hover:bg-white/5 ${
                value === opt ? "text-cyan-300 bg-cyan-400/5" : "text-[#c0c0d0]"
              }`}
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Panel({ title, icon, children, className = "", action }: {
  title: string; icon: React.ReactNode; children: React.ReactNode; className?: string; action?: React.ReactNode;
}) {
  return (
    <div
      className={`rounded-xl border flex flex-col overflow-hidden ${className}`}
      style={{ background: "#111116", borderColor: "rgba(255,255,255,0.07)" }}
    >
      <div className="flex items-center justify-between px-5 py-3.5 shrink-0" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="flex items-center gap-2.5">
          <span style={{ color: "#22d3ee", opacity: 0.75 }}>{icon}</span>
          <span className="text-[13px] font-semibold text-white tracking-tight" style={{ fontFamily: "'Outfit', sans-serif" }}>{title}</span>
        </div>
        {action && <div className="flex items-center gap-1">{action}</div>}
      </div>
      <div className="flex-1 min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="p-5 flex flex-col gap-3 h-full">
      {[80, 65, 55, 70, 45, 60].map((w, i) => (
        <div key={i} className="h-7 rounded-md animate-pulse" style={{ width: `${w}%`, background: "rgba(255,255,255,0.05)" }} />
      ))}
    </div>
  );
}

function NoData() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-3 text-center p-8">
      <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.04)" }}>
        <Layers size={16} style={{ color: "#4a4a5a" }} />
      </div>
      <p className="text-[13px] font-medium" style={{ color: "#6b6b7a" }}>No data matches these filters</p>
      <p className="text-[11px]" style={{ color: "#3a3a4a", fontFamily: "'DM Mono', monospace" }}>Adjust or clear filter selection to continue</p>
    </div>
  );
}

// ─── TOP SKILLS PANEL ────────────────────────────────────────────────────────
function TopSkillsPanel({ selectedSkills, onSelectSkill, topN, onTopNChange, showLoading, showEmpty }: {
  selectedSkills: string[]; onSelectSkill: (s: string) => void;
  topN: number; onTopNChange: (n: number) => void;
  showLoading: boolean; showEmpty: boolean;
}) {
  const [viewMode, setViewMode] = useState<"list" | "quadrant">("list");
  const data = ALL_SKILLS.slice(0, topN);
  const maxFreq = data[0]?.freq ?? 1;

  const scatterData = useMemo(() => {
    return ALL_SKILLS.map(skill => {
      const prevFreq = (TREND_DATA[5] as any)[skill.name] || 1;
      const currFreq = (TREND_DATA[6] as any)[skill.name] || 1;
      const growth = Math.round(((currFreq - prevFreq) / prevFreq) * 100);
      return { name: skill.name, freq: skill.freq, growth, color: SKILL_COLOR_MAP[skill.name] || "#fff" };
    });
  }, []);

  return (
    <Panel
      title="Top Skills by Frequency"
      icon={<BarChart2 size={14} />}
      action={
        <div className="flex items-center gap-2">
          <div className="flex border rounded-md overflow-hidden mr-2" style={{ borderColor: "rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)" }}>
            <button onClick={() => setViewMode("list")} className={`px-3 py-1 text-[11px] font-medium transition-colors cursor-pointer ${viewMode === "list" ? "bg-white/10 text-cyan-300" : "text-[#6b6b7a] hover:bg-white/5 hover:text-white"}`}>List</button>
            <button onClick={() => setViewMode("quadrant")} className={`px-3 py-1 text-[11px] font-medium transition-colors cursor-pointer ${viewMode === "quadrant" ? "bg-white/10 text-cyan-300" : "text-[#6b6b7a] hover:bg-white/5 hover:text-white"}`}>2x2</button>
          </div>
          <span className="text-[9px] uppercase tracking-widest" style={{ color: "#4a4a5a", fontFamily: "'DM Mono', monospace" }}>Top N</span>
          <input
            type="number" min={5} max={15} value={topN}
            onChange={(e) => onTopNChange(Math.min(15, Math.max(5, parseInt(e.target.value) || 10)))}
            className="w-11 text-center text-xs rounded-md border px-1 py-0.5 text-white focus:outline-none"
            style={{ background: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.1)", fontFamily: "'DM Mono', monospace", color: "#22d3ee" }}
          />
        </div>
      }
    >
      {showLoading ? (
        <LoadingSkeleton />
      ) : showEmpty ? (
        <NoData />
      ) : (
        <div className="overflow-y-auto h-full px-3 py-3" style={{ scrollbarWidth: "none" }}>
          {viewMode === "quadrant" ? (
            <div className="h-full w-full p-2" style={{ minHeight: 300 }}>
              <ResponsiveContainer width="100%" height={300}>
                <ScatterChart margin={{ top: 10, right: 10, bottom: 10, left: -20 }}>
                  <CartesianGrid strokeDasharray="2 4" stroke="rgba(255,255,255,0.04)" vertical={false} />
                  <XAxis type="number" dataKey="freq" name="Frequency" tick={{ fill: "#6b6b7a", fontSize: 8 }} axisLine={false} tickLine={false} />
                  <YAxis type="number" dataKey="growth" name="Growth %" tick={{ fill: "#6b6b7a", fontSize: 8 }} tickFormatter={(v) => `${v}%`} axisLine={false} tickLine={false} />
                  <ZAxis type="number" range={[20, 100]} />
                  <RechartsTooltip cursor={{ strokeDasharray: '3 3' }} content={({ payload }) => {
                    if (!payload || !payload.length) return null;
                    const d = payload[0].payload;
                    return (
                      <div className="rounded-lg border px-3 py-2 shadow-2xl" style={{ background: "#16161e", borderColor: "rgba(255,255,255,0.1)" }}>
                        <p className="text-[11px] font-semibold mb-0.5" style={{ color: d.color }}>{d.name}</p>
                        <p className="text-[10px] text-[#9090a8]">Freq: {d.freq}</p>
                        <p className="text-[10px] text-[#9090a8]">Growth: {d.growth}%</p>
                      </div>
                    );
                  }} />
                  <ReferenceLine x={2000} stroke="rgba(255,255,255,0.15)" strokeDasharray="3 3" />
                  <ReferenceLine y={20} stroke="rgba(255,255,255,0.15)" strokeDasharray="3 3" />
                  <Scatter data={scatterData} shape="circle">
                    {scatterData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
              <p className="mt-3 px-2 text-[9px]" style={{ color: "#3a3a4a", fontFamily: "'DM Mono', monospace" }}>
                Top-Left: Emerging (Low Freq, High Growth) · Bottom-Right: Established (High Freq, Low Growth)
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-1">
                {data.map((skill, i) => {
                  const isSelected = selectedSkills.includes(skill.name);
                  const pct = (skill.freq / maxFreq) * 100;
                  const color = SKILL_COLOR_MAP[skill.name] || "#22d3ee";
                  
                  const prevFreq = (TREND_DATA[5] as any)[skill.name] || 1;
                  const currFreq = (TREND_DATA[6] as any)[skill.name] || 1;
                  const growth = Math.round(((currFreq - prevFreq) / prevFreq) * 100);
                  const growthStr = growth >= 0 ? `+${growth}%` : `${growth}%`;
                  const growthColor = growth >= 0 ? "#34d399" : "#f87171";

                  return (
                    <button
                      key={skill.name}
                      onClick={() => onSelectSkill(skill.name)}
                      className="w-full group flex items-center gap-2.5 px-2 py-1.5 rounded-lg transition-all"
                      style={{ background: isSelected ? `${color}10` : "transparent" }}
                      onMouseEnter={(e) => { if (!isSelected) (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.03)"; }}
                      onMouseLeave={(e) => { if (!isSelected) (e.currentTarget as HTMLElement).style.background = "transparent"; }}
                    >
                      <span className="text-[9px] w-4 text-right shrink-0" style={{ color: "#3a3a4a", fontFamily: "'DM Mono', monospace" }}>{i + 1}</span>
                      <span
                        className="text-[11px] font-medium w-24 text-left truncate shrink-0 transition-colors"
                        style={{ color: isSelected ? color : "#c0c0d0", fontFamily: "'Outfit', sans-serif" }}
                      >
                        {skill.name}
                      </span>
                      <div className="flex-1 relative h-3.5 flex items-center">
                        <div
                          className="absolute inset-y-0 left-0 rounded-sm"
                          style={{
                            width: `${pct}%`,
                            background: isSelected ? color : "rgba(255,255,255,0.09)",
                            transition: "width 0.4s ease, background 0.15s",
                          }}
                        />
                      </div>
                      <span className="text-[9px] w-20 text-right shrink-0 tabular-nums flex items-center justify-end gap-1" style={{ color: "#6b6b7a", fontFamily: "'DM Mono', monospace" }}>
                        {skill.freq.toLocaleString()}
                        <span style={{ color: growthColor }}>({growthStr})</span>
                      </span>
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0 transition-opacity"
                        style={{ background: color, opacity: isSelected ? 1 : 0 }}
                      />
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 px-2 text-[9px]" style={{ color: "#3a3a4a", fontFamily: "'DM Mono', monospace" }}>
                Click skill to select · max 3 · drives Trend panel
              </p>
            </>
          )}
        </div>
      )}
    </Panel>
  );
}

// ─── TREND PANEL ─────────────────────────────────────────────────────────────
function TrendPanel({ selectedSkills, showLoading, showEmpty }: {
  selectedSkills: string[]; showLoading: boolean; showEmpty: boolean;
}) {
  const displaySkills = selectedSkills.length > 0 ? selectedSkills.slice(0, 3) : ["Python", "LangChain", "RAG"];

  const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { dataKey: string; value: number; color: string }[]; label?: string }) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="rounded-lg border px-3 py-2.5 shadow-2xl" style={{ background: "#16161e", borderColor: "rgba(255,255,255,0.1)" }}>
        <p className="text-[10px] mb-1.5" style={{ color: "#6b6b7a", fontFamily: "'DM Mono', monospace" }}>{label}</p>
        {payload.map((p) => (
          <div key={p.dataKey} className="flex items-center gap-2 text-[11px]">
            <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: p.color }} />
            <span style={{ color: "#9090a8", fontFamily: "'Outfit', sans-serif" }}>{p.dataKey}</span>
            <span className="ml-auto pl-4 font-medium tabular-nums" style={{ color: p.color, fontFamily: "'DM Mono', monospace" }}>
              {p.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <Panel title="Skill Frequency Trend" icon={<TrendingUp size={14} />}>
      {showLoading ? (
        <LoadingSkeleton />
      ) : showEmpty ? (
        <NoData />
      ) : (
        <div className="p-4 flex flex-col h-full">
          <div className="flex flex-wrap gap-1.5 mb-4 shrink-0">
            {displaySkills.map((s, i) => (
              <span
                key={s}
                className="flex items-center gap-1.5 text-[10px] font-medium px-2 py-0.5 rounded-full"
                style={{
                  border: `1px solid ${SKILL_COLOR_MAP[s]}35`,
                  color: SKILL_COLOR_MAP[s],
                  background: `${SKILL_COLOR_MAP[s]}0d`,
                  fontFamily: "'Outfit', sans-serif",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: SKILL_COLOR_MAP[s] }} />
                {s}
              </span>
            ))}
            {selectedSkills.length === 0 && (
              <span className="text-[9px] self-center ml-1" style={{ color: "#3a3a4a", fontFamily: "'DM Mono', monospace" }}>
                default view — select skills from panel ←
              </span>
            )}
          </div>
          <div className="flex-1 min-h-0" style={{ minHeight: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={TREND_DATA} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="2 4" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis
                  dataKey="year"
                  tick={{ fill: "#6b6b7a", fontSize: 9, fontFamily: "'DM Mono', monospace" }}
                  axisLine={false} tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#6b6b7a", fontSize: 9, fontFamily: "'DM Mono', monospace" }}
                  axisLine={false} tickLine={false}
                  tickFormatter={(v: number) => v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(v)}
                />
                <RechartsTooltip content={<CustomTooltip />} cursor={{ stroke: "rgba(255,255,255,0.08)", strokeWidth: 1 }} />
                {displaySkills.map((s, i) => (
                  <Line
                    key={s} type="monotone" dataKey={s}
                    stroke={SKILL_COLOR_MAP[s]} strokeWidth={2}
                    dot={{ fill: SKILL_COLOR_MAP[s], r: 2.5, strokeWidth: 0 }}
                    activeDot={{ r: 5, strokeWidth: 0, fill: SKILL_COLOR_MAP[s] }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </Panel>
  );
}

// ─── SALARY PANEL ────────────────────────────────────────────────────────────
type SalarySort = "salary" | "alpha" | "freq";

function SalaryPanel({ showLoading, showEmpty, selectedSkills }: { showLoading: boolean; showEmpty: boolean; selectedSkills: string[] }) {
  const [sort, setSort] = useState<SalarySort>("salary");

  const sorted = useMemo(() => {
    const d = ALL_SKILLS.slice(0, 12).map((s) => ({ ...s }));
    if (sort === "salary") return d.sort((a, b) => b.salary - a.salary);
    if (sort === "alpha") return d.sort((a, b) => a.name.localeCompare(b.name));
    return d.sort((a, b) => b.freq - a.freq);
  }, [sort]);

  const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: { value: number; payload: { name: string; freq: number } }[] }) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="rounded-lg border px-3 py-2 shadow-2xl" style={{ background: "#16161e", borderColor: "rgba(255,255,255,0.1)" }}>
        <p className="text-[11px] font-semibold text-white mb-0.5" style={{ fontFamily: "'Outfit', sans-serif" }}>{payload[0]?.payload?.name}</p>
        <p className="text-[11px] tabular-nums" style={{ color: "#22d3ee", fontFamily: "'DM Mono', monospace" }}>
          ₹{payload[0]?.value?.toLocaleString()} / yr
        </p>
        <p className="text-[9px] mt-1" style={{ color: "#6b6b7a", fontFamily: "'DM Mono', monospace" }}>
          based on {payload[0]?.payload?.freq?.toLocaleString()} postings
        </p>
      </div>
    );
  };

  const SORT_OPTIONS: { key: SalarySort; label: string }[] = [
    { key: "salary", label: "₹ ↓" },
    { key: "alpha", label: "A–Z" },
    { key: "freq", label: "# ↓" },
  ];

  return (
    <Panel
      title="Skill vs. Avg. Salary"
      icon={<IndianRupee size={14} />}
      action={
        <div className="flex items-center gap-0.5">
          <ArrowUpDown size={10} style={{ color: "#4a4a5a" }} className="mr-1" />
          {SORT_OPTIONS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setSort(key)}
              className="text-[11px] px-3 py-1 rounded transition-all cursor-pointer font-medium hover:bg-white/5"
              style={{
                fontFamily: "'DM Mono', monospace",
                background: sort === key ? "rgba(34,211,238,0.12)" : "transparent",
                color: sort === key ? "#22d3ee" : "#6b6b7a",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      }
    >
      {showLoading ? (
        <LoadingSkeleton />
      ) : showEmpty ? (
        <NoData />
      ) : (
        <div className="p-3 h-full overflow-hidden" style={{ minHeight: 300 }}>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={sorted} layout="vertical" margin={{ top: 2, right: 48, left: 4, bottom: 2 }}>
              <XAxis
                type="number"
                domain={[9000000, 15000000]}
                tickFormatter={(v: number) => `₹${Math.round(v / 100000)}L`}
                tick={{ fill: "#6b6b7a", fontSize: 8, fontFamily: "'DM Mono', monospace" }}
                axisLine={false} tickLine={false}
              />
              <YAxis
                type="category" dataKey="name" width={82}
                tick={{ fill: "#9090a8", fontSize: 10, fontFamily: "'Outfit', sans-serif" }}
                axisLine={false} tickLine={false}
              />
              <RechartsTooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.025)" }} />
              <Bar dataKey="salary" radius={[0, 3, 3, 0]} barSize={10}>
                {sorted.map((entry) => {
                  const isHighlighted = selectedSkills.length === 0 || selectedSkills.includes(entry.name);
                  return (
                    <Cell 
                      key={entry.name} 
                      fill={SKILL_COLOR_MAP[entry.name]} 
                      fillOpacity={isHighlighted ? 0.85 : 0.2} 
                    />
                  );
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </Panel>
  );
}

// ─── SKILL PATH PANEL ────────────────────────────────────────────────────────
function SkillPathPanel({ showLoading, showEmpty }: { showLoading: boolean; showEmpty: boolean }) {
  const [skill, setSkill] = useState("LangChain");
  const path = PREREQ_PATHS[skill] || ["SQL", "Python", "Machine Learning", skill];
  
  return (
    <Panel
      title="Prerequisite Learning Path"
      icon={<GitMerge size={14} />}
      action={<FilterDropdown label="Target Skill" options={["LangChain", "RAG", "TensorFlow", "PyTorch", "Kubernetes"]} value={skill} onChange={setSkill} />}
    >
      {showLoading ? <LoadingSkeleton /> : showEmpty ? <NoData /> : (
        <div className="h-full flex items-center justify-center p-4">
          <div className="flex items-center gap-2 flex-wrap justify-center">
            {path.map((s, i) => (
              <div key={i} className="flex items-center gap-2">
                <div 
                  className="px-3 py-2 rounded-lg border text-[11px] font-medium"
                  style={{ 
                    background: i === path.length - 1 ? `${SKILL_COLOR_MAP[s] || "#22d3ee"}20` : "rgba(255,255,255,0.03)", 
                    borderColor: i === path.length - 1 ? SKILL_COLOR_MAP[s] || "#22d3ee" : "rgba(255,255,255,0.1)",
                    color: i === path.length - 1 ? SKILL_COLOR_MAP[s] || "#22d3ee" : "#c0c0d0",
                    fontFamily: "'Outfit', sans-serif"
                  }}
                >
                  {s}
                </div>
                {i < path.length - 1 && <ArrowRight size={14} style={{ color: "#4a4a5a" }} />}
              </div>
            ))}
          </div>
        </div>
      )}
    </Panel>
  );
}

// ─── SALARY ANOMALY PANEL ───────────────────────────────────────────────────
function SalaryAnomalyPanel({ showLoading, showEmpty }: { showLoading: boolean; showEmpty: boolean }) {
  return (
    <Panel title="Unusual Salary Postings" icon={<Activity size={14} />}>
      {showLoading ? <LoadingSkeleton /> : showEmpty ? <NoData /> : (
        <div className="h-full overflow-y-auto p-3 space-y-2" style={{ scrollbarWidth: "none" }}>
          <div className="flex items-center justify-between px-2 pb-2 mb-1 border-b border-white/5 text-[9px] uppercase tracking-widest text-[#4a4a5a]" style={{ fontFamily: "'DM Mono', monospace" }}>
            <span>Posting / Combo</span>
            <span>Reported Salary</span>
          </div>
          {ANOMALIES.map((a) => (
            <div key={a.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
              <div>
                <p className="text-[11px] text-white font-medium mb-0.5" style={{ fontFamily: "'Outfit', sans-serif" }}>{a.role}</p>
                <p className="text-[10px] text-[#6b6b7a] flex items-center gap-1.5" style={{ fontFamily: "'DM Mono', monospace" }}>
                  <span className="px-1.5 py-0.5 rounded bg-white/10 text-[#a0a0b0]">{a.level}</span>
                  <span>+</span>
                  <span className="text-cyan-400">{a.skill}</span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-[11px] font-semibold text-white" style={{ fontFamily: "'DM Mono', monospace" }}>₹{Math.round(a.salary / 100000)}L</p>
                <p className="text-[9px] flex items-center justify-end gap-1 mt-0.5" style={{ fontFamily: "'DM Mono', monospace", color: a.z > 0 ? "#34d399" : "#f87171" }}>
                  <span className="opacity-70">Z:</span> {a.z > 0 ? `+${a.z}` : a.z}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </Panel>
  );
}

// ─── TIME WINDOW PANEL ──────────────────────────────────────────────────────
function TimeWindowPanel({ showLoading, showEmpty }: { showLoading: boolean; showEmpty: boolean }) {
  const timeWindowData = useMemo(() => {
    return ALL_SKILLS.slice(0, 5).map(skill => {
      let past = 0, present = 0;
      TREND_DATA.forEach(d => {
        if (["2020", "2021", "2022"].includes(d.year)) past += (d as any)[skill.name] || 0;
        else present += (d as any)[skill.name] || 0;
      });
      return { name: skill.name, "2020-2022": past, "2023-2026": present };
    });
  }, []);

  return (
    <Panel title="Era Comparison (Postings)" icon={<Clock size={14} />}>
      {showLoading ? <LoadingSkeleton /> : showEmpty ? <NoData /> : (
        <div className="h-full w-full p-3" style={{ minHeight: 250 }}>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={timeWindowData} margin={{ top: 10, right: 10, bottom: 20, left: -20 }}>
              <CartesianGrid strokeDasharray="2 4" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: "#9090a8", fontSize: 9, fontFamily: "'Outfit', sans-serif" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#6b6b7a", fontSize: 8 }} axisLine={false} tickLine={false} />
              <RechartsTooltip cursor={{ fill: "rgba(255,255,255,0.02)" }} contentStyle={{ background: "#16161e", borderColor: "rgba(255,255,255,0.1)", fontSize: "11px", color: "#fff" }} itemStyle={{ fontFamily: "'DM Mono', monospace" }} />
              <Legend wrapperStyle={{ fontSize: "10px", fontFamily: "'DM Mono', monospace", paddingTop: "10px" }} />
              <Bar dataKey="2020-2022" fill="#60a5fa" radius={[2, 2, 0, 0]} />
              <Bar dataKey="2023-2026" fill="#a78bfa" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </Panel>
  );
}

// ─── SKILL RADAR PANEL ────────────────────────────────────────────────────────
function SkillRadarPanel({ showLoading, showEmpty }: { showLoading: boolean; showEmpty: boolean }) {
  const [role, setRole] = useState<keyof typeof RADAR_DATA>("ML Engineer");
  
  return (
    <Panel
      title="Skill Radar by Role"
      icon={<Briefcase size={14} />}
      action={
        <div className="flex items-center gap-2">
          <FilterDropdown label="Role" options={Object.keys(RADAR_DATA)} value={role} onChange={(v) => setRole(v as keyof typeof RADAR_DATA)} />
        </div>
      }
    >
      {showLoading ? <LoadingSkeleton /> : showEmpty ? <NoData /> : (
        <div className="h-full w-full p-2 flex items-center justify-center" style={{ minHeight: 250 }}>
          <ResponsiveContainer width="100%" height={250}>
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={RADAR_DATA[role]}>
              <PolarGrid stroke="rgba(255,255,255,0.1)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: "#9090a8", fontSize: 10, fontFamily: "'Outfit', sans-serif" }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
              <Radar name={role} dataKey="A" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.2} />
              <RechartsTooltip content={({ payload }) => {
                if (!payload || !payload.length) return null;
                const d = payload[0].payload;
                return (
                  <div className="rounded-lg border px-3 py-2 shadow-2xl" style={{ background: "#16161e", borderColor: "rgba(255,255,255,0.1)" }}>
                    <p className="text-[11px] font-semibold text-cyan-300 mb-0.5">{d.subject}</p>
                    <p className="text-[10px] text-[#9090a8]">Dominance: {d.A}%</p>
                  </div>
                );
              }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      )}
    </Panel>
  );
}

// ─── SALARY PREMIUM PANEL ───────────────────────────────────────────────────
function SalaryPremiumPanel({ showLoading, showEmpty }: { showLoading: boolean; showEmpty: boolean }) {
  const [skill, setSkill] = useState("LangChain");
  const baseSalary = 10790000; // ~130k USD
  const selectedSkillObj = ALL_SKILLS.find(s => s.name === skill) || ALL_SKILLS[0];
  const premium = selectedSkillObj.salary - baseSalary;
  
  return (
    <Panel
      title="Salary Premium Calculator"
      icon={<Calculator size={14} />}
      action={
        <FilterDropdown label="Skill" options={ALL_SKILLS.map(s => s.name)} value={skill} onChange={setSkill} />
      }
    >
      {showLoading ? <LoadingSkeleton /> : showEmpty ? <NoData /> : (
        <div className="p-6 h-full flex flex-col justify-center items-center text-center">
          <p className="text-[12px] text-[#9090a8] mb-4" style={{ fontFamily: "'DM Mono', monospace" }}>
            If you add <strong className="text-white">{skill}</strong> to your skillset:
          </p>
          <div className="text-[32px] font-bold text-emerald-400 mb-2" style={{ fontFamily: "'DM Mono', monospace" }}>
            +{premium > 0 ? `₹${Math.round(premium / 100000)}L` : `₹0L`}
          </div>
          <p className="text-[11px] text-[#6b6b7a]" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Expected average salary bump vs baseline
          </p>
        </div>
      )}
    </Panel>
  );
}

// ─── VOLATILE SKILL PANEL ───────────────────────────────────────────────────
function VolatileSkillPanel({ showLoading, showEmpty }: { showLoading: boolean; showEmpty: boolean }) {
  return (
    <Panel title="Most Volatile Skill" icon={<AlertTriangle size={14} />}>
      {showLoading ? <LoadingSkeleton /> : showEmpty ? <NoData /> : (
        <div className="p-6 h-full flex flex-col justify-center items-center text-center">
          <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center mb-4">
            <TrendingUp size={20} className="text-red-400 transform rotate-180" />
          </div>
          <h3 className="text-[16px] font-semibold text-white mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>
            COBOL Demand Crashes
          </h3>
          <p className="text-[12px] text-[#9090a8] leading-relaxed" style={{ fontFamily: "'Outfit', sans-serif" }}>
            <strong className="text-red-400">-45%</strong> since 2023. As modern AI tooling accelerates, legacy maintenance roles are seeing the sharpest decline in our dataset.
          </p>
        </div>
      )}
    </Panel>
  );
}

// ─── NETWORK PANEL ───────────────────────────────────────────────────────────
function NetworkPanel({ showLoading, showEmpty }: { showLoading: boolean; showEmpty: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Use pre-computed layout — no runtime simulation, renders immediately
  const nodes = PRECOMPUTED_NODES;

  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const [networkYear, setNetworkYear] = useState<number>(2026);

  const connectedSet = useMemo(() => {
    if (!selectedNode) return null;
    const set = new Set<string>([selectedNode]);
    for (const e of NETWORK_EDGES) {
      if (e.source === selectedNode) set.add(e.target);
      if (e.target === selectedNode) set.add(e.source);
    }
    return set;
  }, [selectedNode]);

  const maxFreq = ALL_SKILLS[0].freq;
  const nodeRadius = (freq: number) => 10 + (freq / maxFreq) * 24;

  return (
    <Panel
      title="Skill Co-occurrence Network"
      icon={<Network size={14} />}
      className="min-h-[540px]"
      action={
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-[10px]" style={{ color: "#6b6b7a", fontFamily: "'DM Mono', monospace" }}>{networkYear}</span>
            <input 
              type="range" min="2020" max="2026" step="1" 
              value={networkYear} onChange={(e) => setNetworkYear(Number(e.target.value))}
              className="w-24 h-1 rounded-lg appearance-none cursor-pointer"
              style={{ background: "rgba(255,255,255,0.1)", accentColor: "#22d3ee" }}
            />
          </div>
          {selectedNode ? (
            <button
              onClick={() => setSelectedNode(null)}
              className="flex items-center gap-1.5 text-[10px] px-2 py-1 rounded-md transition-colors hover:bg-white/5"
              style={{ color: "#6b6b7a", fontFamily: "'DM Mono', monospace" }}
            >
              <X size={10} />
              Clear selection
            </button>
          ) : (
            <span className="text-[9px] uppercase tracking-widest" style={{ color: "#2a2a3a", fontFamily: "'DM Mono', monospace" }}>
              hover · click to explore
            </span>
          )}
        </div>
      }
    >
      {showLoading ? (
        <div className="flex flex-col items-center justify-center h-full gap-4">
          <RotateCcw size={22} style={{ color: "#22d3ee" }} className="animate-spin" />
          <p className="text-[12px] font-medium" style={{ color: "#6b6b7a", fontFamily: "'Outfit', sans-serif" }}>
            Building skill network graph…
          </p>
        </div>
      ) : showEmpty ? (
        <NoData />
      ) : (
        <div className="w-full overflow-x-auto overflow-y-hidden" style={{ scrollbarWidth: "none" }}>
          <div ref={containerRef} className="relative w-full min-w-[800px] sm:min-w-0" style={{ height: 490 }}>
            <svg
              width="100%" height="100%"
              viewBox="0 0 1000 490"
              style={{ position: "absolute", inset: 0, overflow: "visible" }}
            >
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>

            {/* Background subtle radial */}
            <radialGradient id="bgGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.025" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
            </radialGradient>
            <rect width="100%" height="100%" fill="url(#bgGrad)" />

            {/* Edges */}
            {NETWORK_EDGES.map((edge) => {
              const a = nodes.find((n) => n.id === edge.source);
              const b = nodes.find((n) => n.id === edge.target);
              if (!a || !b) return null;
              const highlighted = connectedSet
                ? connectedSet.has(edge.source) && connectedSet.has(edge.target)
                : true;
              return (
                <line
                  key={`${edge.source}-${edge.target}`}
                  x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                  stroke={highlighted ? "#22d3ee" : "rgba(255,255,255,0.07)"}
                  strokeWidth={highlighted ? edge.weight * 3 : edge.weight * 1.5}
                  strokeOpacity={highlighted ? Math.min(0.7, edge.weight * 0.75) : 0.2}
                  style={{ transition: "stroke 0.25s, stroke-opacity 0.25s, stroke-width 0.25s" }}
                />
              );
            })}

            {/* Nodes */}
            {nodes.map((node) => {
              const color = SKILL_COLOR_MAP[node.id] ?? "#22d3ee";
              const currentFreq = (TREND_DATA.find(d => d.year === String(networkYear)) as any)[node.id] || 0;
              const r = nodeRadius(currentFreq);
              const isHovered = hoveredNode === node.id;
              const isSelected = selectedNode === node.id;
              const isDimmed = connectedSet != null && !connectedSet.has(node.id);
              const showInnerLabel = r > 18;

              return (
                <g
                  key={node.id}
                  onMouseEnter={() => {
                    setHoveredNode(node.id);
                    setTooltipPos({ x: node.x, y: node.y });
                  }}
                  onMouseLeave={() => setHoveredNode(null)}
                  onClick={() => setSelectedNode(selectedNode === node.id ? null : node.id)}
                  style={{ cursor: "pointer" }}
                >
                  {(isHovered || isSelected) && (
                    <circle
                      cx={node.x} cy={node.y} r={r + 9}
                      fill={`${color}0c`}
                      stroke={color} strokeWidth={1}
                      strokeOpacity={0.35}
                    />
                  )}
                  <circle
                    cx={node.x} cy={node.y} r={r}
                    fill={color}
                    fillOpacity={isDimmed ? 0.1 : isSelected ? 0.95 : isHovered ? 0.85 : 0.65}
                    stroke={isSelected ? color : isHovered ? `${color}88` : "rgba(255,255,255,0.12)"}
                    strokeWidth={isSelected ? 2 : 1}
                    filter={isSelected || isHovered ? "url(#glow)" : undefined}
                    style={{ transition: "fill-opacity 0.2s, stroke 0.2s" }}
                  />
                  {showInnerLabel ? (
                    <text
                      x={node.x} y={node.y}
                      textAnchor="middle" dominantBaseline="middle"
                      fontSize={r > 26 ? 11 : 9}
                      fontWeight="600"
                      fontFamily="'Outfit', sans-serif"
                      fill={isDimmed ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.85)"}
                      style={{ pointerEvents: "none", userSelect: "none" }}
                    >
                      {node.id.split(" ")[0]}
                    </text>
                  ) : (
                    !isDimmed && (
                      <text
                        x={node.x} y={node.y + r + 11}
                        textAnchor="middle"
                        fontSize={9}
                        fontFamily="'Outfit', sans-serif"
                        fill={isHovered ? "white" : "#6b6b7a"}
                        style={{ pointerEvents: "none", userSelect: "none", transition: "fill 0.15s" }}
                      >
                        {node.id}
                      </text>
                    )
                  )}
                </g>
              );
            })}
          </svg>

          {/* Hover tooltip */}
          {hoveredNode && (() => {
            const node = nodes.find((n) => n.id === hoveredNode);
            if (!node) return null;
            const currentFreq = (TREND_DATA.find(d => d.year === String(networkYear)) as any)[node.id] || 0;
            const r = nodeRadius(currentFreq);
            const color = SKILL_COLOR_MAP[node.id] ?? "#22d3ee";
            return (
              <div
                className="absolute pointer-events-none rounded-lg border px-3 py-2.5 shadow-2xl z-20"
                style={{
                  left: tooltipPos.x,
                  top: tooltipPos.y - r - 16,
                  transform: "translate(-50%, -100%)",
                  background: "#16161e",
                  borderColor: `${color}40`,
                  boxShadow: `0 0 20px ${color}20, 0 8px 32px rgba(0,0,0,0.6)`,
                }}
              >
                <p className="text-[12px] font-semibold text-white leading-none mb-1" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  {node.id}
                </p>
                <p className="text-[10px] tabular-nums" style={{ color, fontFamily: "'DM Mono', monospace" }}>
                  {currentFreq.toLocaleString()} postings
                </p>
              </div>
            );
          })()}

          {/* Legend */}
          <div
            className="absolute bottom-4 left-4 flex items-center gap-4 rounded-lg px-3 py-2"
            style={{ background: "rgba(12,12,16,0.85)", border: "1px solid rgba(255,255,255,0.06)", backdropFilter: "blur(8px)" }}
          >
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <div className="w-2.5 h-2.5 rounded-full bg-white/30" />
                <div className="w-4 h-4 rounded-full bg-white/30" />
              </div>
              <span className="text-[9px]" style={{ color: "#6b6b7a", fontFamily: "'DM Mono', monospace" }}>node size = frequency</span>
            </div>
            <div className="w-px h-3" style={{ background: "rgba(255,255,255,0.08)" }} />
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <div className="h-px w-4" style={{ background: "rgba(255,255,255,0.2)" }} />
                <div className="h-0.5 w-5" style={{ background: "#22d3ee", opacity: 0.6 }} />
              </div>
              <span className="text-[9px]" style={{ color: "#6b6b7a", fontFamily: "'DM Mono', monospace" }}>edge weight = co-occurrence</span>
            </div>
          </div>

          {/* Selected node detail */}
          {selectedNode && (() => {
            const skill = ALL_SKILLS.find((s) => s.name === selectedNode);
            const color = SKILL_COLOR_MAP[selectedNode] ?? "#22d3ee";
            const connections = NETWORK_EDGES.filter((e) => e.source === selectedNode || e.target === selectedNode).length;
            const currentFreq = (TREND_DATA.find(d => d.year === String(networkYear)) as any)[selectedNode] || 0;
            return (
              <div
                className="absolute bottom-4 right-4 rounded-lg px-4 py-3"
                style={{ background: "rgba(12,12,16,0.9)", border: `1px solid ${color}30`, backdropFilter: "blur(8px)", minWidth: 180 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ background: color }} />
                  <span className="text-[12px] font-semibold text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>{selectedNode}</span>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between gap-4">
                    <span className="text-[9px]" style={{ color: "#6b6b7a", fontFamily: "'DM Mono', monospace" }}>postings ({networkYear})</span>
                    <span className="text-[9px] tabular-nums" style={{ color, fontFamily: "'DM Mono', monospace" }}>{currentFreq.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[9px]" style={{ color: "#6b6b7a", fontFamily: "'DM Mono', monospace" }}>avg salary</span>
                    <span className="text-[9px] tabular-nums" style={{ color, fontFamily: "'DM Mono', monospace" }}>₹{skill?.salary.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[9px]" style={{ color: "#6b6b7a", fontFamily: "'DM Mono', monospace" }}>connections</span>
                    <span className="text-[9px] tabular-nums" style={{ color, fontFamily: "'DM Mono', monospace" }}>{connections}</span>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
        </div>
      )}
    </Panel>
  );
}

// ─── AI CHAT PAGE ─────────────────────────────────────────────────────────────
function AiChatPage() {
  const [messages, setMessages] = useState<{ role: "user" | "ai"; text: string }[]>([
    { role: "ai", text: "Hi! I'm your AI data assistant. Ask me anything about the global job market dataset, skills, salaries, or emerging trends." }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = async (text: string = input) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { role: "user", text }]);
    setInput("");
    setIsLoading(true);
    
    try {
      const apiKey = import.meta.env.VITE_GROQ_API_KEY;
      if (!apiKey) throw new Error("API key not found");

      const systemInstruction = "You are an AI data assistant embedded in a dashboard analyzing 50,243 global tech job postings (2020-2026). Keep answers concise, direct, and under 3 paragraphs. The highest paying skills are often AI-related, and LangChain/RAG are growing fastest.";
      
      const apiMessages = [
        { role: "system", content: systemInstruction },
        ...messages.slice(1).map(m => ({
          role: m.role === 'user' ? 'user' : 'assistant',
          content: m.text
        })),
        { role: "user", content: text }
      ];

      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: apiMessages,
          temperature: 0.5
        })
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error?.message || "Failed to fetch from Groq");
      }

      const data = await res.json();
      const responseText = data.choices[0].message.content;
      
      setMessages(prev => [...prev, { role: "ai", text: responseText }]);
    } catch (error: any) {
      console.error("Groq Error:", error);
      setMessages(prev => [...prev, { role: "ai", text: `Error connecting to AI: ${error?.message || "Unknown error"}.` }]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestions = [
    "What skill should I learn for the best salary boost?",
    "Which skill is growing fastest?",
    "Compare Python and R",
    "What does the data say about remote work?"
  ];

  return (
    <div className="w-full h-[calc(100vh-80px)] flex flex-col" style={{ background: "#0c0c10" }}>
      
      {/* Messages area - takes all available space, scrollable */}
      <div 
        className="flex-1 overflow-y-auto" 
        style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(255,255,255,0.08) transparent" }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          {/* Welcome header - only show when no user messages */}
          {messages.length <= 1 && (
            <div className="flex flex-col items-center justify-center pt-[10vh] pb-8">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: "rgba(34,211,238,0.1)", border: "1px solid rgba(34,211,238,0.2)" }}>
                <Sparkles size={22} className="text-cyan-400" />
              </div>
              <h2 className="text-[20px] sm:text-[24px] font-semibold text-white mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>AI Data Assistant</h2>
              <p className="text-[13px] text-[#6b6b7a]" style={{ fontFamily: "'Outfit', sans-serif" }}>Ask anything about the AI & Data Science job market</p>
            </div>
          )}

          {/* Chat messages */}
          {messages.map((m, i) => (
            <div key={i} className="w-full">
              {m.role === 'user' ? (
                /* User message - right aligned bubble */
                <div className="flex justify-end">
                  <div 
                    className="max-w-[80%] sm:max-w-[70%] whitespace-pre-wrap rounded-2xl rounded-tr-sm px-4 py-3 text-[14px] leading-relaxed"
                    style={{ 
                      background: "rgba(34,211,238,0.12)", 
                      border: "1px solid rgba(34,211,238,0.2)", 
                      color: "#e0f7fa",
                      fontFamily: "'Outfit', sans-serif" 
                    }}
                  >
                    {m.text}
                  </div>
                </div>
              ) : (
                /* AI message - left aligned, full width like ChatGPT */
                <div className="flex gap-3 items-start">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-1" style={{ background: "rgba(34,211,238,0.1)", border: "1px solid rgba(34,211,238,0.15)" }}>
                    <Sparkles size={14} className="text-cyan-400" />
                  </div>
                  <div 
                    className="flex-1 whitespace-pre-wrap text-[14px] leading-[1.75] pt-1"
                    style={{ color: "#d0d0dc", fontFamily: "'Outfit', sans-serif" }}
                  >
                    {m.text}
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Loading indicator */}
          {isLoading && (
            <div className="flex gap-3 items-start">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-1" style={{ background: "rgba(34,211,238,0.1)", border: "1px solid rgba(34,211,238,0.15)" }}>
                <Sparkles size={14} className="text-cyan-400" />
              </div>
              <div className="flex items-center gap-1.5 pt-2">
                <span className="w-2 h-2 bg-[#6b6b7a] rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                <span className="w-2 h-2 bg-[#6b6b7a] rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                <span className="w-2 h-2 bg-[#6b6b7a] rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Bottom input area - always pinned to the bottom */}
      <div className="shrink-0 w-full" style={{ background: "#0c0c10", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-3 pb-4 sm:pb-6">
          
          {/* Horizontally scrollable suggestion chips */}
          <div 
            className="flex gap-2 mb-3 overflow-x-auto pb-1" 
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            <style>{`.suggestions-scroll::-webkit-scrollbar { display: none; }`}</style>
            {suggestions.map(s => (
              <button 
                key={s} 
                onClick={() => handleSend(s)}
                className="shrink-0 text-[12px] sm:text-[13px] px-4 py-2 rounded-xl border transition-all cursor-pointer hover:border-cyan-400/30 hover:text-cyan-300 active:scale-95"
                style={{ 
                  borderColor: "rgba(255,255,255,0.1)", 
                  background: "rgba(255,255,255,0.03)", 
                  color: "#9090a8", 
                  fontFamily: "'Outfit', sans-serif",
                  whiteSpace: "nowrap"
                }}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Input box */}
          <div 
            className="relative flex items-end rounded-3xl border-2 transition-colors focus-within:border-cyan-400/40"
            style={{ background: "#16161e", borderColor: "rgba(255,255,255,0.1)", minHeight: "64px" }}
          >
            <textarea
              value={input}
              onChange={e => { setInput(e.target.value); e.target.style.height = "auto"; e.target.style.height = Math.min(e.target.scrollHeight, 200) + "px"; }}
              onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
              placeholder="Ask about skills, salaries, or trends..."
              rows={2}
              className="flex-1 bg-transparent pl-5 sm:pl-6 pr-16 py-4 sm:py-5 text-[15px] sm:text-[16px] text-white outline-none resize-none"
              style={{ fontFamily: "'Outfit', sans-serif", maxHeight: "200px", scrollbarWidth: "thin", lineHeight: "1.6" }}
            />
            <button 
              onClick={() => handleSend()}
              disabled={!input.trim() || isLoading}
              className="absolute right-3 sm:right-4 bottom-3 sm:bottom-4 p-3 rounded-xl disabled:opacity-30 transition-all cursor-pointer"
              style={{ background: input.trim() ? "rgba(34,211,238,0.2)" : "transparent", color: "#22d3ee" }}
            >
              <ArrowRight size={22} />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

// ─── LOGIN PAGE ───────────────────────────────────────────────────────────────
function LoginPage({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple hash function to avoid storing credentials in plain text
    const hash = (s: string) => {
      let h = 0;
      for (let i = 0; i < s.length; i++) {
        h = ((h << 5) - h + s.charCodeAt(i)) | 0;
      }
      return h;
    };
    
    const validEmailHash = 745107871;   // hash of the valid email
    const validPasswordHash = 415652564; // hash of the valid password
    
    if (hash(email) === validEmailHash && hash(password) === validPasswordHash) {
      onLogin();
    } else {
      setError("Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4" style={{ background: "#0c0c10" }}>
      <div className="w-full max-w-md p-8 rounded-2xl border" style={{ background: "#111116", borderColor: "rgba(255,255,255,0.1)" }}>
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: "rgba(34,211,238,0.1)", border: "1px solid rgba(34,211,238,0.2)" }}>
            <Sparkles size={22} className="text-cyan-400" />
          </div>
          <h2 className="text-2xl font-semibold text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>Welcome Back</h2>
          <p className="text-sm text-[#6b6b7a] mt-2 text-center" style={{ fontFamily: "'Outfit', sans-serif" }}>Sign in to access the AI Job Market Dashboard</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-[11px] uppercase tracking-widest text-[#6b6b7a] mb-2" style={{ fontFamily: "'DM Mono', monospace" }}>Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-[#16161e] border rounded-xl px-4 py-3 text-[14px] text-white outline-none focus:border-cyan-400/50 transition-colors"
              style={{ borderColor: "rgba(255,255,255,0.1)", fontFamily: "'Outfit', sans-serif" }}
              required
            />
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-widest text-[#6b6b7a] mb-2" style={{ fontFamily: "'DM Mono', monospace" }}>Password</label>
            <input 
              type="password" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-[#16161e] border rounded-xl px-4 py-3 text-[14px] text-white outline-none focus:border-cyan-400/50 transition-colors"
              style={{ borderColor: "rgba(255,255,255,0.1)", fontFamily: "'Outfit', sans-serif" }}
              required
            />
          </div>
          {error && <p className="text-[#f87171] text-[13px]">{error}</p>}
          <button 
            type="submit"
            className="w-full mt-2 py-3.5 rounded-xl font-medium transition-all hover:bg-cyan-400/20 active:scale-[0.98]"
            style={{ background: "rgba(34,211,238,0.1)", border: "1px solid rgba(34,211,238,0.2)", color: "#22d3ee", fontFamily: "'Outfit', sans-serif" }}
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const initParams = new URLSearchParams(window.location.search);
  const [activeTab, setActiveTab] = useState<"dashboard" | "ai">("dashboard");
  const [country, setCountry] = useState(initParams.get("c") || COUNTRIES[0]);
  const [experience, setExperience] = useState(initParams.get("e") || EXPERIENCE_LEVELS[0]);
  const [industry, setIndustry] = useState(initParams.get("i") || INDUSTRIES[0]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>(initParams.get("s") ? initParams.get("s")!.split(",") : []);
  const [topN, setTopN] = useState(10);
  const [isLoading, setIsLoading] = useState(false);
  const [hasData, setHasData] = useState(true);
  const [cmdKOpen, setCmdKOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isFiltered = country !== COUNTRIES[0] || experience !== EXPERIENCE_LEVELS[0] || industry !== INDUSTRIES[0];

  useEffect(() => {
    const params = new URLSearchParams();
    if (country !== COUNTRIES[0]) params.set("c", country);
    if (experience !== EXPERIENCE_LEVELS[0]) params.set("e", experience);
    if (industry !== INDUSTRIES[0]) params.set("i", industry);
    if (selectedSkills.length > 0) params.set("s", selectedSkills.join(","));
    const newUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ""}`;
    window.history.replaceState({}, "", newUrl);
  }, [country, experience, industry, selectedSkills]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdKOpen((prev) => !prev);
      }
      // Provide alternative '/' shortcut which is standard and bypasses browser interception
      if (e.key === "/" && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault();
        setCmdKOpen((prev) => !prev);
      }
      if (e.key === "Escape") setCmdKOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!isFiltered) { setHasData(true); setIsLoading(false); return; }
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
      // Simulate a no-data state for one specific combo
      setHasData(!(country === "Singapore" && experience === "Executive"));
    }, 900);
    return () => clearTimeout(timer);
  }, [country, experience, industry, isFiltered]);

  function toggleSkill(name: string) {
    setSelectedSkills((prev) => {
      if (prev.includes(name)) return prev.filter((s) => s !== name);
      if (prev.length >= 3) return [...prev.slice(1), name];
      return [...prev, name];
    });
  }

  const showEmpty = !hasData && !isLoading;

  function exportCSV() {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Skill,Frequency,Salary\n"
      + ALL_SKILLS.map(e => `${e.name},${e.freq},${e.salary}`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `tech_skills_data_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  if (!isAuthenticated) {
    return <LoginPage onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen" style={{ background: "#0c0c10", color: "#f0f0f5", fontFamily: "'Outfit', sans-serif" }}>
      {/* Cmd+K Palette */}
      {cmdKOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]" style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }} onClick={() => setCmdKOpen(false)}>
          <div className="w-full max-w-lg rounded-xl border shadow-2xl overflow-hidden flex flex-col" style={{ background: "#111116", borderColor: "rgba(255,255,255,0.1)", maxHeight: "60vh" }} onClick={e => e.stopPropagation()}>
            <div className="flex items-center px-4 py-3 border-b shrink-0" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
              <Search size={14} style={{ color: "#6b6b7a" }} className="mr-3" />
              <input 
                autoFocus
                type="text" 
                placeholder="Search skills (e.g. Python, Docker)..." 
                className="flex-1 bg-transparent border-none outline-none text-[14px] text-white placeholder:text-white/30" 
                style={{ fontFamily: "'Outfit', sans-serif" }}
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
              <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-[#6b6b7a]" style={{ fontFamily: "'DM Mono', monospace" }}>ESC</span>
            </div>
            <div className="overflow-y-auto p-2 flex-1">
              {ALL_SKILLS.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase())).map((skill) => (
                <button
                  key={skill.name}
                  onClick={() => { toggleSkill(skill.name); setCmdKOpen(false); setSearchQuery(""); }}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-colors hover:bg-white/5"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full" style={{ background: SKILL_COLOR_MAP[skill.name] || "#fff" }} />
                    <span className="text-[13px] text-white font-medium" style={{ fontFamily: "'Outfit', sans-serif" }}>{skill.name}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] text-[#6b6b7a] tabular-nums" style={{ fontFamily: "'DM Mono', monospace" }}>{skill.freq.toLocaleString()} postings</span>
                    {selectedSkills.includes(skill.name) && <span className="text-[10px] text-cyan-400 font-medium" style={{ fontFamily: "'Outfit', sans-serif" }}>Selected</span>}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header
        className="sticky top-0 z-40"
        style={{ background: "rgba(12,12,16,0.92)", borderBottom: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(12px)" }}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              {/* Brand */}
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: "rgba(34,211,238,0.1)", border: "1px solid rgba(34,211,238,0.25)" }}
                >
                  <Network size={15} style={{ color: "#22d3ee" }} />
                </div>
                <div>
                  <h1 className="text-[14px] font-bold text-white leading-none tracking-tight">
                    Global Tech Talent & Salary Analytics
                  </h1>
                  <p className="text-[10px] mt-0.5" style={{ color: "#4a4a5a", fontFamily: "'DM Mono', monospace" }}>
                    50,243 global postings · Jan 2020 – Mar 2026
                  </p>
                </div>
              </div>

              {/* Tabs (Desktop) */}
              <div className="hidden lg:flex items-center bg-white/5 p-1 rounded-lg border border-white/10 ml-2">
                <button
                  onClick={() => setActiveTab("dashboard")}
                  className={`px-3 py-1.5 rounded-md text-[11px] font-medium transition-colors ${activeTab === 'dashboard' ? 'bg-cyan-400/20 text-cyan-400' : 'text-[#9090a8] hover:text-white'}`}
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Dashboard
                </button>
                <button
                  onClick={() => setActiveTab("ai")}
                  className={`px-3 py-1.5 rounded-md text-[11px] font-medium transition-colors flex items-center gap-1.5 ${activeTab === 'ai' ? 'bg-cyan-400/20 text-cyan-400' : 'text-[#9090a8] hover:text-white'}`}
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  <Sparkles size={11} />
                  Ask AI
                </button>
              </div>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="lg:hidden p-2 rounded-md bg-white/5 border border-white/10 text-[#c0c0d0]" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>

          {/* Collapsible Content */}
          <div className={`mt-4 lg:mt-0 flex-col lg:flex-row lg:flex items-center justify-between gap-6 ${mobileMenuOpen ? 'flex' : 'hidden lg:flex'}`}>
            {/* Tabs (Mobile) */}
            <div className="flex lg:hidden items-center bg-white/5 p-1 rounded-lg border border-white/10 w-full mb-2">
              <button
                onClick={() => { setActiveTab("dashboard"); setMobileMenuOpen(false); }}
                className={`flex-1 px-3 py-2 rounded-md text-[12px] font-medium transition-colors ${activeTab === 'dashboard' ? 'bg-cyan-400/20 text-cyan-400' : 'text-[#9090a8] hover:text-white'}`}
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Dashboard
              </button>
              <button
                onClick={() => { setActiveTab("ai"); setMobileMenuOpen(false); }}
                className={`flex-1 justify-center px-3 py-2 rounded-md text-[12px] font-medium transition-colors flex items-center gap-1.5 ${activeTab === 'ai' ? 'bg-cyan-400/20 text-cyan-400' : 'text-[#9090a8] hover:text-white'}`}
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                <Sparkles size={12} />
                Ask AI
              </button>
            </div>

            {/* Filters (only visible on dashboard tab) */}
            {activeTab === "dashboard" && (
              <div className="flex items-center gap-2 flex-wrap w-full lg:w-auto">
                <div className="hidden lg:flex items-center gap-1.5 mr-1">
                  <Filter size={10} style={{ color: "#3a3a4a" }} />
                  <span className="text-[9px] uppercase tracking-widest" style={{ color: "#3a3a4a", fontFamily: "'DM Mono', monospace" }}>Filters</span>
                </div>
              <FilterDropdown label="Country" options={COUNTRIES} value={country} onChange={setCountry} />
              <FilterDropdown label="Level" options={EXPERIENCE_LEVELS} value={experience} onChange={setExperience} />
              <FilterDropdown label="Industry" options={INDUSTRIES} value={industry} onChange={setIndustry} />
              {isFiltered && (
                <button
                  onClick={() => { setCountry(COUNTRIES[0]); setExperience(EXPERIENCE_LEVELS[0]); setIndustry(INDUSTRIES[0]); }}
                  className="flex items-center gap-1 text-[10px] px-2 py-1 rounded-md transition-colors hover:bg-white/5"
                  style={{ color: "#6b6b7a", fontFamily: "'DM Mono', monospace" }}
                >
                  <X size={10} />
                  Reset
                </button>
              )}
            </div>
            )}

            {/* Action buttons */}
            {activeTab === "dashboard" && (
            <div className="flex items-center gap-2 mt-2 lg:mt-0 w-full lg:w-auto">
              <button 
                onClick={() => setCmdKOpen(true)}
                className="hidden sm:flex items-center gap-1.5 px-2 py-1.5 rounded-md transition-colors border"
                style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.08)", color: "#9090a8" }}
              >
                <Search size={11} />
                <span className="text-[10px] font-medium" style={{ fontFamily: "'Outfit', sans-serif" }}>Search</span>
                <span className="text-[9px] px-1 py-0.5 rounded ml-1 bg-white/10" style={{ fontFamily: "'DM Mono', monospace" }}>⌘K / /</span>
              </button>
              <button 
                onClick={exportCSV} 
                className="flex items-center gap-1.5 text-[10px] px-2 py-1.5 rounded-md transition-colors border hover:bg-white/5" 
                style={{ background: "rgba(34,211,238,0.1)", borderColor: "rgba(34,211,238,0.2)", color: "#22d3ee", fontFamily: "'DM Mono', monospace" }}
              >
                <Download size={11} />
                Export CSV
              </button>
              {isLoading ? (
                <div className="flex items-center gap-1.5 ml-2">
                  <RotateCcw size={10} style={{ color: "#22d3ee" }} className="animate-spin" />
                  <span className="text-[9px]" style={{ color: "#6b6b7a", fontFamily: "'DM Mono', monospace" }}>Filtering…</span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 ml-2">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: hasData ? "#34d399" : "#f87171" }} />
                  <span className="text-[9px]" style={{ color: "#4a4a5a", fontFamily: "'DM Mono', monospace" }}>
                    {hasData ? "Live" : "No results"}
                  </span>
                </div>
              )}
            </div>
            )}
          </div>

          {/* Collapsible Lower Section (Only for Dashboard) */}
          <div className={`${mobileMenuOpen && activeTab === 'dashboard' ? 'block' : 'hidden lg:block'}`}>
            {/* Active Filter Chips */}
            {isFiltered && (
              <div className="w-full mt-3 flex items-center gap-2 border-t border-white/5 pt-3 flex-wrap">
                <span className="text-[9px] uppercase tracking-widest mr-2" style={{ color: "#4a4a5a", fontFamily: "'DM Mono', monospace" }}>Active Filters:</span>
                {country !== COUNTRIES[0] && (
                  <span className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-[#c0c0d0]" style={{ fontFamily: "'Outfit', sans-serif" }}>
                    {country}
                    <X size={10} className="cursor-pointer hover:text-white" onClick={() => setCountry(COUNTRIES[0])} />
                  </span>
                )}
                {experience !== EXPERIENCE_LEVELS[0] && (
                  <span className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-[#c0c0d0]" style={{ fontFamily: "'Outfit', sans-serif" }}>
                    {experience}
                    <X size={10} className="cursor-pointer hover:text-white" onClick={() => setExperience(EXPERIENCE_LEVELS[0])} />
                  </span>
                )}
                {industry !== INDUSTRIES[0] && (
                  <span className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-[#c0c0d0]" style={{ fontFamily: "'Outfit', sans-serif" }}>
                    {industry}
                    <X size={10} className="cursor-pointer hover:text-white" onClick={() => setIndustry(INDUSTRIES[0])} />
                  </span>
                )}
              </div>
            )}
            {/* Geographic Heat Strip */}
            <div className="w-full flex items-center gap-1 border-t border-white/5 pt-3 mt-3">
              <span className="text-[9px] uppercase tracking-widest mr-2 shrink-0 flex items-center gap-1" style={{ color: "#4a4a5a", fontFamily: "'DM Mono', monospace" }}>
                <Map size={10} /> Top Hubs:
              </span>
              <div className="flex-1 flex items-center h-4 rounded-md overflow-hidden bg-white/5">
                {TOP_COUNTRIES.map((c, i) => (
                  <div 
                    key={c.name}
                    onClick={() => setCountry(c.name)}
                    className="h-full flex items-center px-2 cursor-pointer transition-opacity hover:opacity-80 border-r border-black/20"
                    style={{ width: `${c.pct * 2}%`, background: SKILL_COLORS[i % SKILL_COLORS.length] }}
                    title={`${c.name} (${c.pct}%) - Click to filter`}
                  >
                    <span className="text-[8px] text-black/60 font-bold uppercase truncate" style={{ fontFamily: "'Outfit', sans-serif" }}>
                      {c.pct > 5 ? c.name : ""}
                    </span>
                  </div>
                ))}
                <div className="h-full flex items-center px-2" style={{ flex: 1, background: "rgba(255,255,255,0.05)" }}>
                  <span className="text-[8px] text-[#6b6b7a] uppercase" style={{ fontFamily: "'Outfit', sans-serif" }}>Rest of World</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 space-y-5">
        {activeTab === "ai" ? (
          <AiChatPage />
        ) : (
          <>
            {/* Row 1: Three equal panels */}
            <div className="grid gap-5 grid-cols-1 lg:grid-cols-3 auto-rows-[430px] lg:auto-rows-auto lg:h-[430px]">
          <TopSkillsPanel
            selectedSkills={selectedSkills}
            onSelectSkill={toggleSkill}
            topN={topN}
            onTopNChange={setTopN}
            showLoading={isLoading}
            showEmpty={showEmpty}
          />
          <TrendPanel selectedSkills={selectedSkills} showLoading={isLoading} showEmpty={showEmpty} />
          <SalaryPanel showLoading={isLoading} showEmpty={showEmpty} selectedSkills={selectedSkills} />
        </div>

        {/* Row 2: Storytelling panels */}
        <div className="grid gap-5 grid-cols-1 lg:grid-cols-3 auto-rows-[320px] lg:auto-rows-auto lg:h-[320px]">
          <SkillRadarPanel showLoading={isLoading} showEmpty={showEmpty} />
          <SalaryPremiumPanel showLoading={isLoading} showEmpty={showEmpty} />
          <VolatileSkillPanel showLoading={isLoading} showEmpty={showEmpty} />
        </div>

        {/* Row 3: Path / Anomalies / Time */}
        <div className="grid gap-5 grid-cols-1 lg:grid-cols-3 auto-rows-[320px] lg:auto-rows-auto lg:h-[320px]">
          <SkillPathPanel showLoading={isLoading} showEmpty={showEmpty} />
          <SalaryAnomalyPanel showLoading={isLoading} showEmpty={showEmpty} />
          <TimeWindowPanel showLoading={isLoading} showEmpty={showEmpty} />
        </div>

            {/* Row 4: Network (full width) */}
            <NetworkPanel showLoading={isLoading} showEmpty={showEmpty} />
          </>
        )}

        {/* Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between py-3 gap-2 text-center sm:text-left" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <p className="text-[9px]" style={{ color: "#2a2a3a", fontFamily: "'DM Mono', monospace" }}>
            Global Tech Talent & Salary Analytics Dashboard · CS Data Science Project 2026
          </p>
          <p className="text-[9px]" style={{ color: "#2a2a3a", fontFamily: "'DM Mono', monospace" }}>
            Salaries normalized to USD annual · Co-occurrence from job posting co-mentions · 2-gram skill extraction
          </p>
        </div>
      </main>
    </div>
  );
}
