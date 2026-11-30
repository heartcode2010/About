import { useEffect, useRef, useState } from 'react';
import { Move, Terminal as TerminalIcon, X } from 'lucide-react';
import { ARTICLES, BOOK, COMMUNITIES, EXPERIENCES, PROFILE, PROJECTS } from '../data/portfolioData';
import { BackdropEngine } from './WebGLShaderCanvas';

interface TerminalModalProps {
  open: boolean;
  onClose: () => void;
  onCycleBackdrop: () => void;
  backdropMode: BackdropEngine;
}

interface OutputEntry {
  id: number;
  kind: 'command' | 'output' | 'error' | 'ascii';
  text: string;
}

const QUICK_COMMANDS = [
  'neofetch',
  'whoami',
  'philosophy',
  'book',
  'communities',
  'projects',
  'shader',
  'clear',
];

export function TerminalModal({
  open,
  onClose,
  onCycleBackdrop,
  backdropMode,
}: TerminalModalProps) {
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [histIndex, setHistIndex] = useState(-1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragStart = useRef<{ mx: number; my: number; ox: number; oy: number } | null>(null);

  const [history, setHistory] = useState<OutputEntry[]>([
    {
      id: 1,
      kind: 'output',
      text: `Heartcode Technologies Spatial CLI — ${PROFILE.name} (${PROFILE.moniker}).`,
    },
    {
      id: 2,
      kind: 'output',
      text: 'Drag window bar to reposition. Run "neofetch", "book", "communities", or "shader".',
    },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const nextId = useRef(3);

  useEffect(() => {
    if (!open) return;
    setOffset({ x: 0, y: 0 });
    inputRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!dragStart.current) return;
      setOffset({
        x: dragStart.current.ox + (e.clientX - dragStart.current.mx),
        y: dragStart.current.oy + (e.clientY - dragStart.current.my),
      });
    };
    const onUp = () => {
      dragStart.current = null;
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  if (!open) return null;

  const pushLines = (entries: Omit<OutputEntry, 'id'>[]) => {
    setHistory((prev) => [
      ...prev,
      ...entries.map((entry) => ({
        ...entry,
        id: nextId.current++,
      })),
    ]);
  };

  const runCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    const cmd = trimmed.toLowerCase();
    if (!cmd) return;

    setCmdHistory((prev) => [trimmed, ...prev.slice(0, 25)]);
    setHistIndex(-1);

    if (cmd === 'clear') {
      setHistory([
        {
          id: nextId.current++,
          kind: 'output',
          text: 'Buffer cleared. Type "help" to list commands.',
        },
      ]);
      return;
    }

    if (cmd === 'exit' || cmd === 'close' || cmd === 'quit') {
      onClose();
      return;
    }

    const lines: Omit<OutputEntry, 'id'>[] = [{ kind: 'command', text: `$ ${trimmed}` }];

    switch (cmd) {
      case 'help':
        lines.push({
          kind: 'output',
          text: 'Commands: neofetch, whoami, philosophy, company, book, communities, skills, experience, projects, myskool, github, blogs, shader, clear, exit',
        });
        break;
      case 'neofetch':
        lines.push({
          kind: 'ascii',
          text: `  <♥/>  ${PROFILE.moniker} @ ${PROFILE.company}\n  --------------------------------------------------\n  Role:       ${PROFILE.role}\n  Book:       ${BOOK.title} (${BOOK.subtitle})\n  Flagship:   ${PROFILE.flagshipSite}\n  GitHub:     ${PROFILE.githubUrl} (280+ repos)\n  Engine:     WebGL GLSL + Spatial 3D + React 19`,
        });
        break;
      case 'whoami':
        lines.push({
          kind: 'output',
          text: `${PROFILE.name} (${PROFILE.moniker}) — ${PROFILE.role} · ${PROFILE.title}`,
        });
        break;
      case 'philosophy':
        lines.push({
          kind: 'output',
          text: `"${PROFILE.philosophy}"`,
        });
        break;
      case 'company':
        lines.push({
          kind: 'output',
          text: 'Heartcode Technologies — AI systems, Cyber OS, EdTech CBT platforms, UI/UX & Graphics Design, and Full-Stack solutions.',
        });
        break;
      case 'book':
        lines.push({
          kind: 'output',
          text: `${BOOK.title} (${BOOK.subtitle}) — ${BOOK.academy}`,
        });
        lines.push({
          kind: 'output',
          text: `Website: ${BOOK.websiteUrl} | Purchase: ${BOOK.purchaseUrl}`,
        });
        break;
      case 'communities':
        COMMUNITIES.forEach((c) => {
          lines.push({
            kind: 'output',
            text: `${c.name} (${c.kind}): ${c.url}`,
          });
        });
        break;
      case 'skills':
        lines.push({
          kind: 'output',
          text: 'Engineering & AI: TypeScript, React, Next.js, Python, PyTorch, WebGL, Prompt Engineering, Cyber OS',
        });
        lines.push({
          kind: 'output',
          text: 'Design & Writing: UI/UX Design, Graphics Design, Copywriting, Technical Writing, Storytelling, Digital Marketing',
        });
        break;
      case 'experience':
        EXPERIENCES.forEach((exp) => {
          lines.push({
            kind: 'output',
            text: `${exp.role} @ ${exp.organization} (${exp.period})`,
          });
        });
        break;
      case 'projects':
        PROJECTS.forEach((proj, idx) => {
          lines.push({
            kind: 'output',
            text: `${idx + 1}. ${proj.title} — ${proj.liveUrl || proj.githubUrl}`,
          });
        });
        break;
      case 'myskool':
        lines.push({
          kind: 'output',
          text: `MySkool WAEC CBT: ${PROFILE.flagshipSite} — 5,000+ past questions, MathJax, offline study library.`,
        });
        break;
      case 'github':
        lines.push({
          kind: 'output',
          text: `GitHub Profile: ${PROFILE.githubUrl} (280+ repositories)`,
        });
        break;
      case 'shader':
      case 'matrix':
        onCycleBackdrop();
        lines.push({
          kind: 'output',
          text: `Cycled visual engine mode (was: ${backdropMode}).`,
        });
        break;
      case 'blogs':
        ARTICLES.forEach((art, idx) => {
          lines.push({
            kind: 'output',
            text: `${idx + 1}. ${art.title} (${art.readTime})`,
          });
        });
        break;
      case 'contact':
        lines.push({
          kind: 'output',
          text: `Email: ${PROFILE.email} | GitHub: ${PROFILE.githubUrl}`,
        });
        break;
      default:
        lines.push({
          kind: 'error',
          text: `Command not recognized: "${cmd}". Type "help" for available commands.`,
        });
        break;
    }

    pushLines(lines);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const match = QUICK_COMMANDS.find((c) => c.startsWith(input.toLowerCase()));
      if (match) setInput(match);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const idx = Math.min(histIndex + 1, cmdHistory.length - 1);
      setHistIndex(idx);
      setInput(cmdHistory[idx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIndex <= 0) {
        setHistIndex(-1);
        setInput('');
      } else {
        const idx = histIndex - 1;
        setHistIndex(idx);
        setInput(cmdHistory[idx]);
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Heartcode Terminal"
      onClick={onClose}
    >
      <div
        style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
        className="flex w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0A0A0E]/95 shadow-2xl backdrop-blur-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          onPointerDown={(e) => {
            dragStart.current = {
              mx: e.clientX,
              my: e.clientY,
              ox: offset.x,
              oy: offset.y,
            };
          }}
          className="flex cursor-grab active:cursor-grabbing items-center justify-between border-b border-white/10 px-5 py-3.5 select-none"
        >
          <div className="flex items-center gap-2.5 text-sm font-medium text-zinc-200">
            <TerminalIcon className="h-4 w-4 text-orange-400" />
            <span className="font-mono text-xs text-zinc-300">
              aniebietabasi@heartcode-os:~ (zsh)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500">
              <Move className="h-3 w-3" />
              <span>Drag</span>
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close terminal"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 border-b border-white/10 bg-zinc-950/60 px-5 py-2.5">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="rounded-md border border-white/10 bg-zinc-900/70 px-2.5 py-1 font-mono text-xs text-zinc-300 hover:border-orange-500/50 hover:text-orange-400 transition-colors whitespace-nowrap shrink-0"
            >
              {cmd}
            </button>
          ))}
        </div>

        <div
          ref={bodyRef}
          className="h-80 overflow-y-auto px-5 py-4 font-mono text-xs leading-relaxed space-y-2"
        >
          {history.map((item) =>
            item.kind === 'ascii' ? (
              <pre
                key={item.id}
                className="overflow-x-auto rounded-lg border border-orange-500/20 bg-orange-500/5 p-3 text-orange-300 leading-5"
              >
                {item.text}
              </pre>
            ) : (
              <div
                key={item.id}
                className={
                  item.kind === 'command'
                    ? 'text-orange-400'
                    : item.kind === 'error'
                    ? 'text-red-400'
                    : 'text-zinc-300'
                }
              >
                {item.text}
              </div>
            )
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
            setInput('');
          }}
          className="flex items-center gap-2 border-t border-white/10 bg-zinc-950 px-5 py-3"
        >
          <span className="font-mono text-xs text-orange-400 shrink-0">
            heartcode$
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type neofetch, book, communities, shader..."
            aria-label="Terminal command input"
            className="w-full bg-transparent font-mono text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}
