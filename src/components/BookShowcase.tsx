import { ArrowUpRight, BookOpen, ShoppingBag } from 'lucide-react';
import { BOOK } from '../data/portfolioData';
import { SpatialCard } from './SpatialCard';

export function BookShowcase() {
  return (
    <section id="book" className="border-t border-white/10 py-16 lg:py-24">
      <SpatialCard intensity={4} className="p-6 sm:p-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive 3D Hardcover Book Sculpture */}
          <div className="flex items-center justify-center lg:col-span-5">
            <div className="group relative w-64 sm:w-72" style={{ perspective: '1000px' }}>
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-3xl bg-gradient-to-tr from-orange-500/20 via-transparent to-blue-500/15 blur-2xl transition-opacity group-hover:opacity-100 opacity-75"
              />
              <div className="relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-r-2xl rounded-l-md border border-white/15 bg-gradient-to-br from-[#191922] via-[#0F0F14] to-[#07070A] p-7 shadow-2xl transition-transform duration-500 ease-out group-hover:[transform:rotateY(-8deg)_rotateX(4deg)_translateY(-6px)]">
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-3.5 border-r border-white/10 bg-gradient-to-r from-black/75 to-transparent"
                />

                <svg
                  viewBox="0 0 120 120"
                  className="pointer-events-none absolute -right-6 top-16 h-48 w-48 opacity-20"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="60" cy="60" r="48" stroke="#f97316" strokeWidth="1" />
                  <path d="M12 60H108M60 12V108" stroke="#f97316" strokeWidth="0.75" />
                  <rect x="26" y="26" width="68" height="68" stroke="#f4f4f5" strokeWidth="0.6" />
                </svg>

                <div className="relative pl-2">
                  <p className="font-mono text-[10px] tracking-widest text-orange-400 uppercase">
                    {BOOK.academy}
                  </p>
                </div>

                <div className="relative pl-2 space-y-3">
                  <p className="font-mono text-xs text-zinc-400">{BOOK.subtitle}</p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-tight tracking-tight text-zinc-50">
                    {BOOK.title}
                  </h3>
                  <div className="h-0.5 w-12 bg-gradient-to-r from-orange-500 to-sky-400" />
                </div>

                <div className="relative pl-2 border-t border-white/10 pt-3">
                  <p className="text-xs font-medium text-zinc-200">Ambassador Heartcode</p>
                  <p className="text-[11px] text-zinc-400">Aniebietabasi Enobong Etukudo</p>
                </div>
              </div>
            </div>
          </div>

          {/* Book Copy & Direct Links */}
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-3">
              <p className="text-xs font-medium text-orange-400">
                04. Published Book · Visionary Writing
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
                {BOOK.title}
              </h2>
              <p className="text-sm font-medium text-zinc-300">
                {BOOK.subtitle} · {BOOK.academy}
              </p>
            </div>

            <p className="text-base leading-relaxed text-zinc-300">{BOOK.description}</p>

            <ul className="space-y-2 border-t border-white/10 pt-5 text-sm text-zinc-300">
              {BOOK.pillars.map((pillar) => (
                <li key={pillar} className="flex gap-3">
                  <span className="text-orange-400 shrink-0" aria-hidden="true">
                    —
                  </span>
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={BOOK.purchaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-orange-400 transition-colors whitespace-nowrap shrink-0"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Get Your Copy on Selar</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={BOOK.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#07070A]/80 px-5 py-2.5 text-sm font-medium text-zinc-200 hover:border-orange-500/50 hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0"
              >
                <BookOpen className="h-4 w-4 text-orange-400" />
                <span>Explore Book Website</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </SpatialCard>
    </section>
  );
}
