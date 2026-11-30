import { useEffect } from 'react';
import { X } from 'lucide-react';
import { ArticleItem } from '../data/portfolioData';

interface ArticleModalProps {
  article: ArticleItem | null;
  onClose: () => void;
}

export function ArticleModal({ article, onClose }: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
      onClick={onClose}
    >
      <div
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-800 bg-[#111114] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-zinc-800/80 pb-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <span className="text-orange-400">{article.topic}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>{article.published}</span>
            </div>
            <h3 className="font-display text-2xl font-semibold text-zinc-100">
              {article.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 text-zinc-300 hover:bg-zinc-900 hover:text-zinc-100 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <p className="text-sm leading-relaxed text-zinc-300">
            {article.summary}
          </p>

          {article.sections.map((sec) => (
            <div key={sec.heading} className="space-y-2">
              <h4 className="font-display text-base font-semibold text-zinc-100">
                {sec.heading}
              </h4>
              <p className="text-sm leading-relaxed text-zinc-400">
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
