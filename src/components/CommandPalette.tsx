import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Command,
  Copy,
  Globe,
  Layers,
  MessageSquare,
  Palette,
  Search,
  Sparkles,
  Terminal as TerminalIcon,
  X,
} from 'lucide-react';
import { BOOK, COMMUNITIES, PROFILE, PROJECTS } from '../data/portfolioData';
import { BackdropEngine } from './WebGLShaderCanvas';

interface CommandAction {
  id: string;
  label: string;
  detail: string;
  group: 'Navigation' | 'Live Sites' | 'Book & Community' | 'System';
  onRun: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenTerminal: () => void;
  onCycleBackdrop: () => void;
  onSelectProject: (projectId: string) => void;
  backdropMode: BackdropEngine;
}

export function CommandPalette({
  open,
  onClose,
  onOpenTerminal,
  onCycleBackdrop,
  onSelectProject,
  backdropMode,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const t = setTimeout(() => inputRef.current?.focus(), 20);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const actions = useMemo<CommandAction[]>(() => {
    const navItems: CommandAction[] = [
      {
        id: 'nav-about',
        label: 'Jump to About & Heartcode Technologies',
        detail: 'Section 01',
        group: 'Navigation',
        onRun: () => {
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-systems',
        label: 'Inspect Live Signal Topology & 3D Stack',
        detail: 'Section 02',
        group: 'Navigation',
        onRun: () => {
          document.getElementById('capabilities')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-designs',
        label: 'Explore Graphics Design & UI/UX Gallery',
        detail: 'Section 03',
        group: 'Navigation',
        onRun: () => {
          document.getElementById('designs')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-projects',
        label: 'Browse Shipped Platforms & GitHub Links',
        detail: 'Section 06',
        group: 'Navigation',
        onRun: () => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-contact',
        label: 'Go to Contact & Direct Channels',
        detail: 'Section 09',
        group: 'Navigation',
        onRun: () => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
    ];

    const bookAndCommunity: CommandAction[] = [
      {
        id: 'book-site',
        label: `Open ${BOOK.title} Website`,
        detail: 'the-complete-writing-economy.vercel.app',
        group: 'Book & Community',
        onRun: () => {
          window.open(BOOK.websiteUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'book-selar',
        label: `Get ${BOOK.title} on Selar`,
        detail: 'selar.com/x1699t6z95',
        group: 'Book & Community',
        onRun: () => {
          window.open(BOOK.purchaseUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      ...COMMUNITIES.map((c) => ({
        id: `comm-${c.id}`,
        label: `Join ${c.name} (${c.kind})`,
        detail: 'WhatsApp',
        group: 'Book & Community' as const,
        onRun: () => {
          window.open(c.url, '_blank', 'noopener,noreferrer');
          onClose();
        },
      })),
    ];

    const projectActions: CommandAction[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      label: `Inspect ${p.title}`,
      detail: p.liveUrl ? p.liveUrl.replace('https://', '') : 'GitHub Repository',
      group: 'Live Sites',
      onRun: () => {
        onSelectProject(p.id);
        onClose();
      },
    }));

    const sysActions: CommandAction[] = [
      {
        id: 'sys-terminal',
        label: 'Launch Draggable Heartcode Terminal OS',
        detail: 'Interactive Zsh Window',
        group: 'System',
        onRun: () => {
          onClose();
          onOpenTerminal();
        },
      },
      {
        id: 'sys-backdrop',
        label: 'Cycle Visual Engine (WebGL Shader / Matrix / Grid)',
        detail: `Current: ${backdropMode}`,
        group: 'System',
        onRun: () => {
          onCycleBackdrop();
          onClose();
        },
      },
      {
        id: 'sys-copy-email',
        label: `Copy Direct Email (${PROFILE.email})`,
        detail: 'Clipboard',
        group: 'System',
        onRun: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          onClose();
        },
      },
    ];

    return [...sysActions, ...bookAndCommunity, ...projectActions, ...navItems];
  }, [backdropMode, onClose, onCycleBackdrop, onOpenTerminal, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.detail.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#0E0E13] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search className="h-4 w-4 text-zinc-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, book, communities, shader engine..."
            aria-label="Command palette search"
            className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-white/5 p-2">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-zinc-400">
              No matching commands found.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.onRun}
                className="flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-left hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {item.group === 'System' ? (
                    item.id === 'sys-copy-email' ? (
                      <Copy className="h-4 w-4 text-orange-400 shrink-0" />
                    ) : item.id === 'sys-backdrop' ? (
                      <Sparkles className="h-4 w-4 text-sky-400 shrink-0" />
                    ) : (
                      <TerminalIcon className="h-4 w-4 text-orange-400 shrink-0" />
                    )
                  ) : item.group === 'Book & Community' ? (
                    item.id.startsWith('book') ? (
                      <BookOpen className="h-4 w-4 text-orange-400 shrink-0" />
                    ) : (
                      <MessageSquare className="h-4 w-4 text-orange-400 shrink-0" />
                    )
                  ) : item.group === 'Live Sites' ? (
                    <Globe className="h-4 w-4 text-sky-400 shrink-0" />
                  ) : item.id === 'nav-designs' ? (
                    <Palette className="h-4 w-4 text-zinc-400 shrink-0" />
                  ) : (
                    <Layers className="h-4 w-4 text-zinc-400 shrink-0" />
                  )}
                  <span className="truncate text-sm font-medium text-zinc-200">
                    {item.label}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-400 shrink-0">
                  <span>{item.detail}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 bg-zinc-950/70 px-4 py-2.5 text-xs text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <Command className="h-3.5 w-3.5 text-orange-400" />
            <span>Heartcode Spatial Launcher</span>
          </span>
          <span className="font-mono">ESC to close</span>
        </div>
      </div>
    </div>
  );
}
