import { useEffect } from 'react';
import { ExternalLink, Globe, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-800 bg-[#111114] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-zinc-800 bg-[#09090B]">
          {project.image ? (
            <ResilientImage
              src={project.image}
              alt={project.title}
              fallbackTitle={project.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center p-6">
              <pre className="w-full overflow-x-auto rounded-xl border border-zinc-800 bg-[#0D0D12] p-5 font-mono text-xs leading-6 text-zinc-300">
                <code>{project.codePreview}</code>
              </pre>
            </div>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-700/80 bg-zinc-950/85 text-zinc-100 hover:bg-zinc-900 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
              <span aria-hidden="true">·</span>
              <span>{project.stack.join(' / ')}</span>
            </div>
            <h3 className="font-display text-2xl font-semibold text-zinc-100">
              {project.title}
            </h3>
          </div>

          <p className="text-sm leading-relaxed text-zinc-300">
            {project.architecture}
          </p>

          <div className="space-y-3 border-t border-zinc-800/80 pt-5">
            <h4 className="font-display text-sm font-semibold text-zinc-200">
              Key Architectural Highlights
            </h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-orange-400 shrink-0" aria-hidden="true">
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800/80 pt-5">
            <span className="font-mono text-xs text-zinc-400">
              {project.stack.join(' · ')}
            </span>

            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-zinc-100 hover:border-zinc-500 transition-colors whitespace-nowrap shrink-0"
                >
                  <Globe className="h-3.5 w-3.5 text-orange-400" />
                  <span>Open Live Site</span>
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-orange-500 px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-orange-400 transition-colors whitespace-nowrap shrink-0"
              >
                <span>View on GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
