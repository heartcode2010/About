import { BookOpen, Command, Cpu, Globe, Sparkles, Terminal } from 'lucide-react';
import { BOOK, PROFILE } from '../data/portfolioData';
import { BackdropEngine } from './WebGLShaderCanvas';

interface SpatialDockProps {
  onOpenTerminal: () => void;
  onOpenPalette: () => void;
  backdropMode: BackdropEngine;
  onCycleBackdrop: () => void;
}

export function SpatialDock({
  onOpenTerminal,
  onOpenPalette,
  backdropMode,
  onCycleBackdrop,
}: SpatialDockProps) {
  const modeLabel =
    backdropMode === 'shader'
      ? 'Shader'
      : backdropMode === 'matrix'
      ? 'Matrix'
      : 'Grid';

  return (
    <div className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 max-w-[95vw]">
      <div className="flex items-center gap-1 rounded-2xl border border-white/15 bg-[#0C0C10]/85 p-1.5 shadow-2xl backdrop-blur-xl">
        <button
          type="button"
          onClick={onOpenTerminal}
          className="inline-flex items-center gap-1.5 rounded-xl bg-orange-500 px-3 py-2 text-xs font-semibold text-zinc-950 hover:bg-orange-400 transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
        >
          <Terminal className="h-3.5 w-3.5" />
          <span>Terminal OS</span>
        </button>

        <button
          type="button"
          onClick={onOpenPalette}
          className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-zinc-200 hover:bg-white/10 transition-all hover:-translate-y-0.5 whitespace-nowrap shrink-0"
        >
          <Command className="h-3.5 w-3.5 text-orange-400" />
          <span className="hidden sm:inline">Palette</span>
          <span className="font-mono text-[10px] text-zinc-400">⌘K</span>
        </button>

        <button
          type="button"
          onClick={onCycleBackdrop}
          className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-zinc-200 hover:bg-white/10 transition-all hover:-translate-y-0.5 whitespace-nowrap shrink-0"
          title="Switch live background engine"
        >
          <Sparkles className="h-3.5 w-3.5 text-sky-400" />
          <span className="font-mono text-[11px]">{modeLabel}</span>
        </button>

        <a
          href="#capabilities"
          className="hidden md:inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-zinc-300 hover:bg-white/10 hover:text-white transition-all hover:-translate-y-0.5 whitespace-nowrap shrink-0"
        >
          <Cpu className="h-3.5 w-3.5" />
          <span>Topology</span>
        </a>

        <a
          href={PROFILE.flagshipSite}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-zinc-300 hover:bg-white/10 hover:text-white transition-all hover:-translate-y-0.5 whitespace-nowrap shrink-0"
        >
          <Globe className="h-3.5 w-3.5 text-orange-400" />
          <span>MySkool</span>
        </a>

        <a
          href={BOOK.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-zinc-300 hover:bg-white/10 hover:text-white transition-all hover:-translate-y-0.5 whitespace-nowrap shrink-0"
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>Book</span>
        </a>
      </div>
    </div>
  );
}
