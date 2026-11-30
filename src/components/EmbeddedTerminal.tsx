import { useEffect, useRef, useState } from 'react';
import { Maximize2, Terminal as TerminalIcon } from 'lucide-react';
import { BOOK, COMMUNITIES, PROFILE, PROJECTS } from '../data/portfolioData';
import { BackdropEngine } from './WebGLShaderCanvas';

interface EmbeddedTerminalProps {
  onExpand: () => void;
  onCycleBackdrop: () => void;
  backdropMode: BackdropEngine;
}

interface ShellLine {
  id: number;
  kind: 'cmd' | 'out' | 'err' | 'ascii';
  text: string;
}

const SUGGESTED = [
  'neofetch',
  'philosophy',
  'book',
  'communities',
  'projects',
  'shader',
  'help',
];

export function EmbeddedTerminal({
  onExpand,
  onCycleBackdrop,
  backdropMode,
}: EmbeddedTerminalProps) {
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [histIndex, setHistIndex] = useState(-1);
  const [lines, setLines] = useState<ShellLine[]>([
    {
      id: 1,
      kind: 'ascii',
      text: `<♥/> HEARTCODE OS · ${PROFILE.moniker} (@${PROFILE.githubHandle})`,
    },
    {
      id: 2,
      kind: 'out',
      text: 'Run "neofetch", "book", "communities", "projects", or "shader". Tab autocompletes.',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const nextId = useRef(3);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const execute = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const cmd = trimmed.toLowerCase();

    setCmdHistory((prev) => [trimmed, ...prev.slice(0, 20)]);
    setHistIndex(-1);

    if (cmd === 'clear') {
      setLines([
        {
          id: nextId.current++,
          kind: 'out',
          text: 'Terminal cleared. Type "help" for commands.',
        },
      ]);
      return;
    }

    const next: Omit<ShellLine, 'id'>[] = [{ kind: 'cmd', text: `$ ${trimmed}` }];

    switch (cmd) {
      case 'help':
        next.push({
          kind: 'out',
          text: 'Commands: neofetch | whoami | philosophy | book | communities | projects | myskool | shader | clear',
        });
        break;
      case 'neofetch':
        next.push({
          kind: 'ascii',
          text: `OS: Heartcode Spatial Kernel\nCEO: ${PROFILE.shortName} (${PROFILE.company})\nShipped: MySkool CBT, HEARTCODE OS, Cyclun AI, Arcan`,
        });
        break;
      case 'whoami':
        next.push({
          kind: 'out',
          text: `${PROFILE.name} (${PROFILE.moniker}) — ${PROFILE.role}`,
        });
        break;
      case 'philosophy':
        next.push({
          kind: 'out',
          text: `"${PROFILE.philosophy}"`,
        });
        break;
      case 'book':
        next.push({
          kind: 'out',
          text: `${BOOK.title} (${BOOK.subtitle}) -> ${BOOK.websiteUrl}`,
        });
        break;
      case 'communities':
        COMMUNITIES.forEach((c) => {
          next.push({
            kind: 'out',
            text: `${c.name} (${c.kind}) -> ${c.url}`,
          });
        });
        break;
      case 'projects':
        PROJECTS.forEach((p, idx) => {
          next.push({
            kind: 'out',
            text: `[${idx + 1}] ${p.title} -> ${p.liveUrl || p.githubUrl}`,
          });
        });
        break;
      case 'myskool':
        next.push({
          kind: 'out',
          text: `MySkool WAEC CBT live at ${PROFILE.flagshipSite} (5,000+ past questions).`,
        });
        break;
      case 'shader':
      case 'matrix':
        onCycleBackdrop();
        next.push({
          kind: 'out',
          text: `Cycled visual backdrop engine (was: ${backdropMode}).`,
        });
        break;
      default:
        next.push({
          kind: 'err',
          text: `zsh: command not found: ${trimmed} (try "help")`,
        });
        break;
    }

    setLines((prev) => [
      ...prev,
      ...next.map((item) => ({ ...item, id: nextId.current++ })),
    ]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const match = SUGGESTED.find((s) => s.startsWith(input.toLowerCase()));
      if (match) setInput(match);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = Math.min(histIndex + 1, cmdHistory.length - 1);
      setHistIndex(nextIdx);
      setInput(cmdHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIndex <= 0) {
        setHistIndex(-1);
        setInput('');
      } else {
        const nextIdx = histIndex - 1;
        setHistIndex(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    }
  };

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#09090D]/90 backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2 font-mono text-xs text-zinc-300">
          <TerminalIcon className="h-3.5 w-3.5 text-orange-400" />
          <span>heartcode@os:~ (zsh)</span>
        </div>
        <button
          type="button"
          onClick={onExpand}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-zinc-900/80 px-2.5 py-1 text-xs font-medium text-zinc-300 hover:border-orange-500/50 hover:text-zinc-100 transition-colors"
        >
          <Maximize2 className="h-3 w-3" />
          <span>Undock Window</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-b border-white/10 bg-zinc-950/60 px-4 py-2">
        {SUGGESTED.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => execute(cmd)}
            className="rounded border border-white/10 bg-zinc-900/70 px-2 py-0.5 font-mono text-[11px] text-zinc-300 hover:border-orange-500/60 hover:text-orange-400 transition-colors"
          >
            {cmd}
          </button>
        ))}
      </div>

      <div
        ref={scrollRef}
        className="h-60 flex-1 overflow-y-auto px-4 py-3 font-mono text-xs leading-6 space-y-1.5"
      >
        {lines.map((line) =>
          line.kind === 'ascii' ? (
            <pre
              key={line.id}
              className="overflow-x-auto rounded-lg border border-orange-500/20 bg-orange-500/5 p-2.5 text-[11px] leading-5 text-orange-300"
            >
              {line.text}
            </pre>
          ) : (
            <div
              key={line.id}
              className={
                line.kind === 'cmd'
                  ? 'text-orange-400'
                  : line.kind === 'err'
                  ? 'text-red-400'
                  : 'text-zinc-300'
              }
            >
              {line.text}
            </div>
          )
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          execute(input);
          setInput('');
        }}
        className="flex items-center gap-2 border-t border-white/10 bg-zinc-950/80 px-4 py-2.5"
      >
        <span className="font-mono text-xs text-orange-400 shrink-0">~$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter command..."
          aria-label="Embedded terminal command input"
          className="w-full bg-transparent font-mono text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
        />
      </form>
    </div>
  );
}
