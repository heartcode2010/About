import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BookOpen, Cpu, Globe, Lock, TrendingUp, Terminal } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';

interface TopologyNode {
  id: string;
  label: string;
  subtitle: string;
  xPct: number;
  yPct: number;
  projectIds: string[];
  stack: string;
}

const NODES: TopologyNode[] = [
  {
    id: 'core',
    label: 'Heartcode Core',
    subtitle: 'Central TypeScript & AI Orchestration',
    xPct: 50,
    yPct: 50,
    projectIds: ['heartcode-cyber-os', 'myskool-cbt'],
    stack: 'TypeScript · Python · FastAPI · Next.js',
  },
  {
    id: 'ai',
    label: 'Cyclun & Obsydia AI',
    subtitle: 'Autonomous Agents & Synthesis',
    xPct: 20,
    yPct: 22,
    projectIds: ['cyclun-ai', 'dark-obsydia-ai'],
    stack: 'LLMs · Prompt Engineering · LangChain · Edge APIs',
  },
  {
    id: 'edtech',
    label: 'MySkool WAEC CBT',
    subtitle: '5,000+ Questions & Offline Prep',
    xPct: 80,
    yPct: 22,
    projectIds: ['myskool-cbt', 'writing-economy-platform'],
    stack: 'JavaScript · MathJax · PWA Offline · Netlify Edge',
  },
  {
    id: 'cyber',
    label: 'HEARTCODE Cyber OS',
    subtitle: 'Full-Stack Threat Telemetry',
    xPct: 20,
    yPct: 78,
    projectIds: ['heartcode-cyber-os', 'dark-obsydia-ai'],
    stack: 'HEARTCODE OS · TypeScript · CLI Kernel',
  },
  {
    id: 'fintech',
    label: 'Arcan & Publishing',
    subtitle: 'FinTech & Writing Economy Hub',
    xPct: 80,
    yPct: 78,
    projectIds: ['arcan-finance', 'writing-economy-platform'],
    stack: 'React · FinTech UI · Selar · Vercel Edge',
  },
];

const EDGES: [string, string][] = [
  ['core', 'ai'],
  ['core', 'edtech'],
  ['core', 'cyber'],
  ['core', 'fintech'],
  ['ai', 'cyber'],
  ['edtech', 'fintech'],
];

interface SystemTopologyProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function SystemTopology({ onSelectProject }: SystemTopologyProps) {
  const [selectedId, setSelectedId] = useState<string>('core');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const selectedRef = useRef(selectedId);

  useEffect(() => {
    selectedRef.current = selectedId;
  }, [selectedId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = container.clientWidth || 500;
    let height = container.clientHeight || 300;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = container.clientWidth || 500;
      height = container.clientHeight || 300;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const packets = EDGES.map((edge, idx) => ({
      edge,
      progress: (idx * 0.23) % 1,
      speed: 0.0045 + (idx % 3) * 0.0014,
    }));

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const activeId = selectedRef.current;

      for (const [aId, bId] of EDGES) {
        const a = NODES.find((n) => n.id === aId)!;
        const b = NODES.find((n) => n.id === bId)!;
        const x1 = (a.xPct / 100) * width;
        const y1 = (a.yPct / 100) * height;
        const x2 = (b.xPct / 100) * width;
        const y2 = (b.yPct / 100) * height;
        const cx = (x1 + x2) / 2;
        const cy = (y1 + y2) / 2 - (aId === 'core' || bId === 'core' ? 0 : 28);

        const active = aId === activeId || bId === activeId;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.quadraticCurveTo(cx, cy, x2, y2);
        ctx.strokeStyle = active ? 'rgba(249, 115, 22, 0.72)' : 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = active ? 1.6 : 1;
        ctx.stroke();
      }

      if (!prefersReduced) {
        for (const p of packets) {
          p.progress = (p.progress + p.speed) % 1;
          const [aId, bId] = p.edge;
          const a = NODES.find((n) => n.id === aId)!;
          const b = NODES.find((n) => n.id === bId)!;
          const x1 = (a.xPct / 100) * width;
          const y1 = (a.yPct / 100) * height;
          const x2 = (b.xPct / 100) * width;
          const y2 = (b.yPct / 100) * height;
          const cx = (x1 + x2) / 2;
          const cy = (y1 + y2) / 2 - (aId === 'core' || bId === 'core' ? 0 : 28);

          const t = p.progress;
          const inv = 1 - t;
          const px = inv * inv * x1 + 2 * inv * t * cx + t * t * x2;
          const py = inv * inv * y1 + 2 * inv * t * cy + t * t * y2;

          const active = aId === activeId || bId === activeId;
          ctx.beginPath();
          ctx.arc(px, py, active ? 3.2 : 2, 0, Math.PI * 2);
          ctx.fillStyle = active ? '#fb923c' : '#60a5fa';
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const activeNode = NODES.find((n) => n.id === selectedId) || NODES[0];
  const linkedProjects = PROJECTS.filter((p) => activeNode.projectIds.includes(p.id));

  const renderIcon = (id: string) => {
    switch (id) {
      case 'ai':
        return <Cpu className="h-3.5 w-3.5" />;
      case 'edtech':
        return <Globe className="h-3.5 w-3.5" />;
      case 'cyber':
        return <Lock className="h-3.5 w-3.5" />;
      case 'fintech':
        return <TrendingUp className="h-3.5 w-3.5" />;
      default:
        return <Terminal className="h-3.5 w-3.5" />;
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 rounded-2xl border border-white/10 bg-[#0E0E13]/85 p-6 backdrop-blur-xl lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
          <div>
            <h3 className="font-display text-base font-semibold text-zinc-100">
              Live Signal Routing Topology
            </h3>
            <p className="text-xs text-zinc-400">
              Click any node to inspect live subsystem traffic and linked repositories
            </p>
          </div>
          <span className="font-mono text-xs text-orange-400">{activeNode.label}</span>
        </div>

        <div
          ref={containerRef}
          className="relative h-76 w-full overflow-hidden rounded-xl border border-white/10 bg-[#07070A]"
        >
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          />

          {NODES.map((node) => {
            const active = node.id === selectedId;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                style={{ left: `${node.xPct}%`, top: `${node.yPct}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 rounded-xl border px-3 py-2 text-left transition-all whitespace-nowrap ${
                  active
                    ? 'border-orange-400 bg-orange-500 text-zinc-950 shadow-lg shadow-orange-500/25 scale-105'
                    : 'border-white/15 bg-[#121218]/90 text-zinc-200 hover:border-orange-500/50'
                }`}
              >
                {renderIcon(node.id)}
                <span className="font-display text-xs font-semibold">{node.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col justify-between lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-6">
        <div className="space-y-4">
          <div>
            <div className="text-xs font-medium text-orange-400">Active Subsystem</div>
            <h4 className="mt-1 font-display text-xl font-semibold text-zinc-100">
              {activeNode.label}
            </h4>
            <p className="mt-1 text-sm text-zinc-400">{activeNode.subtitle}</p>
          </div>

          <div className="border-t border-white/10 pt-3">
            <div className="text-xs text-zinc-400">Runtime Stack</div>
            <p className="mt-1 font-mono text-xs text-zinc-200">{activeNode.stack}</p>
          </div>

          <div className="space-y-2 border-t border-white/10 pt-3">
            <div className="text-xs text-zinc-400">Connected Live Systems</div>
            <div className="space-y-2">
              {linkedProjects.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => onSelectProject(proj)}
                  className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-[#07070A]/90 px-3.5 py-2.5 text-left hover:border-orange-500/60 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <BookOpen className="h-3.5 w-3.5 text-orange-400 shrink-0" />
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-zinc-100">
                        {proj.title}
                      </div>
                      <div className="truncate text-xs text-zinc-400">{proj.category}</div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-orange-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
