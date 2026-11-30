import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { DesignWorkItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface DesignStudioModalProps {
  design: DesignWorkItem | null;
  onClose: () => void;
}

export function DesignStudioModal({ design, onClose }: DesignStudioModalProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  useEffect(() => {
    if (!design) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [design, onClose]);

  if (!design) return null;

  const copySwatch = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={design.title}
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0E0E13] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 ${
            design.isLogoSpecimen ? 'bg-white p-8' : 'bg-[#07070A]'
          }`}
        >
          <ResilientImage
            src={design.image}
            alt={design.title}
            fallbackTitle={design.title}
            className={`h-full w-full ${
              design.isLogoSpecimen ? 'object-contain' : 'object-cover'
            }`}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close design preview"
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-zinc-950/85 text-zinc-100 hover:bg-zinc-900 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <span className="text-orange-400">{design.discipline}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{design.year}</span>
            </div>
            <h3 className="font-display text-2xl font-semibold text-zinc-100">
              {design.title}
            </h3>
          </div>

          <p className="text-sm leading-relaxed text-zinc-300">{design.summary}</p>

          <div className="border-t border-white/10 pt-4 space-y-2">
            <div className="text-xs font-medium text-zinc-200">Design Rationale</div>
            <p className="text-sm leading-relaxed text-zinc-400">{design.rationale}</p>
          </div>

          <div className="border-t border-white/10 pt-4 space-y-3">
            <div className="text-xs font-medium text-zinc-200">
              Color Palette Swatches (click to copy hex)
            </div>
            <div className="flex flex-wrap gap-2.5">
              {design.palette.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => copySwatch(hex)}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#07070A] px-3 py-1.5 font-mono text-xs text-zinc-200 hover:border-orange-500/60 transition-colors"
                >
                  <span
                    className="h-3.5 w-3.5 rounded-sm border border-white/20"
                    style={{ backgroundColor: hex }}
                  />
                  <span>{hex}</span>
                  {copiedHex === hex && <Check className="h-3 w-3 text-orange-400" />}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-white/10 pt-4 font-mono text-xs text-zinc-400">
            {design.specs}
          </div>
        </div>
      </div>
    </div>
  );
}
