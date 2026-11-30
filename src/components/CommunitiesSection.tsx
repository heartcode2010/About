import { ArrowUpRight, MessageSquare, Radio } from 'lucide-react';
import { COMMUNITIES } from '../data/portfolioData';
import { SpatialCard } from './SpatialCard';

export function CommunitiesSection() {
  return (
    <section id="communities" className="border-t border-white/10 py-16 lg:py-24">
      <div className="space-y-3">
        <p className="text-xs font-medium text-orange-400">
          05. Education & Community Building · 20+ Active Communities
        </p>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-50">
          Mentoring minds across 20+ active educational communities
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">
          Managing and growing over 20 active WhatsApp educational channels and learning
          communities—including flagship hubs Science Zone and UNIFY—to share STEM resources,
          examination preparation materials, academic opportunities, and hands-on mentorship.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {COMMUNITIES.map((item) => (
          <SpatialCard key={item.id} intensity={5} className="p-6 sm:p-8">
            <div className="flex h-full flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-orange-400">
                    {item.kind} · {item.audience}
                  </span>
                  {item.id === 'science-zone' ? (
                    <Radio className="h-4 w-4 text-orange-400 shrink-0" />
                  ) : (
                    <MessageSquare className="h-4 w-4 text-orange-400 shrink-0" />
                  )}
                </div>

                <h3 className="font-display text-2xl font-semibold text-zinc-100">
                  {item.name}
                </h3>

                <p className="text-sm leading-relaxed text-zinc-400">
                  {item.description}
                </p>

                <ul className="space-y-2 border-t border-white/10 pt-4 text-sm text-zinc-300">
                  {item.highlights.map((hl) => (
                    <li key={hl} className="flex gap-2.5">
                      <span className="text-orange-400 shrink-0" aria-hidden="true">
                        —
                      </span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-2">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#07070A]/80 px-4 py-2.5 text-xs font-semibold text-zinc-100 hover:border-orange-500 hover:text-orange-400 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{item.ctaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </SpatialCard>
        ))}
      </div>
    </section>
  );
}
