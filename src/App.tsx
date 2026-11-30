import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Command,
  Copy,
  Github,
  Globe,
  Mail,
  Send,
  Terminal as TerminalIcon,
} from 'lucide-react';
import {
  ARTICLES,
  ArticleItem,
  BOOK,
  COMMUNITIES,
  DESIGN_WORKS,
  DesignWorkItem,
  EXPERIENCES,
  KPI_METRICS,
  PROFILE,
  PROJECTS,
  ProjectItem,
  ROLE_LENSES,
  SKILL_CATEGORIES,
  SkillCategory,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { ResilientImage } from './components/ResilientImage';
import { SkillGlobe } from './components/SkillGlobe';
import { TerminalModal } from './components/TerminalModal';
import { ProjectModal } from './components/ProjectModal';
import { ArticleModal } from './components/ArticleModal';
import { BackdropEngine, WebGLShaderCanvas } from './components/WebGLShaderCanvas';
import { CommandPalette } from './components/CommandPalette';
import { SystemTopology } from './components/SystemTopology';
import { EmbeddedTerminal } from './components/EmbeddedTerminal';
import { BookShowcase } from './components/BookShowcase';
import { CommunitiesSection } from './components/CommunitiesSection';
import { DesignStudioModal } from './components/DesignStudioModal';
import { SpatialCard } from './components/SpatialCard';
import { SpatialDock } from './components/SpatialDock';

type CapabilityFilter = 'all' | SkillCategory['id'];
type HeroStageMode = 'portrait' | 'shell' | 'sphere' | 'logo';

const FILTER_OPTIONS: { id: CapabilityFilter; label: string }[] = [
  { id: 'all', label: 'All Disciplines' },
  { id: 'ai', label: 'AI & Cyber' },
  { id: 'fullstack', label: 'Software & Web' },
  { id: 'creative', label: 'Design & Writing' },
  { id: 'mobile', label: 'Mobile & Automation' },
];

export default function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [backdropMode, setBackdropMode] = useState<BackdropEngine>('shader');
  const [heroStage, setHeroStage] = useState<HeroStageMode>('portrait');
  const [activeLensId, setActiveLensId] = useState<string>(ROLE_LENSES[0].id);

  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);
  const [activeDesign, setActiveDesign] = useState<DesignWorkItem | null>(null);
  const [capabilityFilter, setCapabilityFilter] = useState<CapabilityFilter>('all');

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const cycleBackdrop = () => {
    setBackdropMode((prev) =>
      prev === 'shader' ? 'matrix' : prev === 'matrix' ? 'grid' : 'shader'
    );
  };

  const activeLens = ROLE_LENSES.find((l) => l.id === activeLensId) || ROLE_LENSES[0];

  const filteredCategories =
    capabilityFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === capabilityFilter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim() || !formMessage.trim()) return;
    setFormStatus('sending');
    setTimeout(() => {
      setFormStatus('sent');
      setFormName('');
      setFormEmail('');
      setFormMessage('');
    }, 550);
  };

  return (
    <div id="top" className="relative min-h-screen bg-[#07070A] text-zinc-100">
      <WebGLShaderCanvas mode={backdropMode} />

      {/* Scroll-linked kinetic hairline progress */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-orange-500 via-amber-400 to-sky-400"
      />

      <div className="relative z-10 pb-20">
        <Navbar />

        <main className="mx-auto max-w-6xl px-6">
          {/* Hero Split with Interactive Spatial Stage */}
          <section className="py-12 lg:py-20">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-between lg:col-span-7">
                <div className="space-y-6">
                  {/* Heartcode Technologies Company Identity Lockup */}
                  <div className="inline-flex items-center gap-3.5 rounded-2xl border border-white/15 bg-[#0E0E14]/80 p-2.5 pr-5 backdrop-blur-xl">
                    <div className="h-12 w-16 overflow-hidden rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0">
                      <img
                        src={PROFILE.companyLogoImage}
                        alt="Heartcode Technologies Logo"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <div className="font-display text-sm font-semibold tracking-tight text-zinc-50">
                        {PROFILE.company}
                      </div>
                      <div className="text-xs text-orange-400">
                        {PROFILE.title} · {PROFILE.moniker}
                      </div>
                    </div>
                  </div>

                  {/* Interactive Multidisciplinary Lens Selector */}
                  <div className="space-y-3">
                    <div
                      role="tablist"
                      aria-label="Select discipline perspective"
                      className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0E0E14]/75 p-1 backdrop-blur-md"
                    >
                      {ROLE_LENSES.map((lens) => {
                        const selected = lens.id === activeLensId;
                        return (
                          <button
                            key={lens.id}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            onClick={() => setActiveLensId(lens.id)}
                            className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                              selected ? 'text-zinc-950' : 'text-zinc-400 hover:text-zinc-100'
                            }`}
                          >
                            {selected && (
                              <motion.span
                                layoutId="activeRoleLens"
                                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                                className="absolute inset-0 rounded-lg bg-orange-500"
                              />
                            )}
                            <span className="relative z-10">{lens.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    <h1 className="font-display text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl lg:text-[3.45rem] lg:leading-[1.06]">
                      {PROFILE.philosophy}
                    </h1>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeLens.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="flex flex-wrap items-center gap-3 text-sm text-zinc-300"
                      >
                        <span>{activeLens.headline}</span>
                        <span className="font-mono text-xs text-orange-400">
                          {activeLens.metric}
                        </span>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <p className="max-w-2xl text-base leading-relaxed text-zinc-400">
                    I am <span className="font-medium text-zinc-100">{PROFILE.name}</span> (
                    <span className="text-zinc-200">{PROFILE.moniker}</span>), operating across
                    software engineering, AI & prompt systems, UI/UX & graphics design, STEM
                    education, and publishing{' '}
                    <a
                      href={BOOK.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-orange-400 underline underline-offset-4 hover:text-orange-300"
                    >
                      The Complete Writing Economy
                    </a>
                    .
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setTerminalOpen(true)}
                      className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-orange-400 transition-colors whitespace-nowrap shrink-0 shadow-lg shadow-orange-500/20"
                    >
                      <TerminalIcon className="h-4 w-4" />
                      <span>Launch Terminal OS</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaletteOpen(true)}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0E0E14]/85 px-4 py-2.5 text-sm font-medium text-zinc-200 hover:border-white/30 transition-colors whitespace-nowrap shrink-0 backdrop-blur-md"
                    >
                      <Command className="h-4 w-4 text-orange-400" />
                      <span>Command Palette</span>
                      <span className="font-mono text-xs text-zinc-400">⌘K</span>
                    </button>

                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0E0E14]/85 px-4 py-2.5 text-sm font-medium text-zinc-300 hover:border-white/30 hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0 backdrop-blur-md"
                    >
                      <Github className="h-4 w-4" />
                      <span>@{PROFILE.githubHandle}</span>
                    </a>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <p className="text-xs text-zinc-400">
                    {PROFILE.disciplines.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Right Column: Morphing Spatial Hero Stage */}
              <div className="lg:col-span-5 flex flex-col gap-3">
                <SpatialCard intensity={5} className="flex-1 min-h-[470px]">
                  {heroStage === 'portrait' && (
                    <div className="relative h-full min-h-[470px] w-full">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <img
                          src={PROFILE.portraitImage}
                          alt={`${PROFILE.name} — ${PROFILE.moniker}`}
                          style={{ width: '150%', height: '66.6667%', maxWidth: 'none' }}
                          className="shrink-0 -rotate-90 object-cover"
                        />
                      </div>
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07070A]/95 via-[#07070A]/15 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-6">
                        <div className="text-xs font-medium text-orange-400">
                          {PROFILE.moniker}
                        </div>
                        <p className="mt-0.5 font-display text-lg font-semibold text-zinc-50">
                          {PROFILE.name}
                        </p>
                        <p className="text-xs text-zinc-300">
                          {PROFILE.title} · Author · Creative Technologist
                        </p>
                      </div>
                    </div>
                  )}

                  {heroStage === 'shell' && (
                    <div className="h-full min-h-[470px] p-3">
                      <EmbeddedTerminal
                        onExpand={() => setTerminalOpen(true)}
                        onCycleBackdrop={cycleBackdrop}
                        backdropMode={backdropMode}
                      />
                    </div>
                  )}

                  {heroStage === 'sphere' && (
                    <div className="h-full min-h-[470px] p-3 flex flex-col justify-center">
                      <SkillGlobe />
                    </div>
                  )}

                  {heroStage === 'logo' && (
                    <div className="flex h-full min-h-[470px] flex-col justify-between p-6">
                      <div className="flex-1 overflow-hidden rounded-xl bg-white p-8 flex items-center justify-center">
                        <img
                          src={PROFILE.companyLogoImage}
                          alt="Heartcode Technologies Brand Mark"
                          className="max-h-56 w-full object-contain"
                        />
                      </div>
                      <div className="mt-5 space-y-1.5">
                        <h3 className="font-display text-lg font-semibold text-zinc-100">
                          {PROFILE.company}
                        </h3>
                        <p className="text-xs leading-relaxed text-zinc-400">
                          Building software systems, AI agents, cyber intelligence OS, EdTech
                          platforms, and human-centered graphic design.
                        </p>
                      </div>
                    </div>
                  )}
                </SpatialCard>

                {/* Stage Morph Switcher */}
                <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#0E0E14]/85 p-1.5 backdrop-blur-xl">
                  {(
                    [
                      { id: 'portrait', label: 'Portrait' },
                      { id: 'shell', label: 'Live Shell' },
                      { id: 'sphere', label: '3D Stack' },
                      { id: 'logo', label: 'Brand Logo' },
                    ] as { id: HeroStageMode; label: string }[]
                  ).map((mode) => {
                    const active = heroStage === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setHeroStage(mode.id)}
                        className={`flex-1 rounded-lg py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-orange-500 text-zinc-950 font-semibold'
                            : 'text-zinc-400 hover:text-zinc-100'
                        }`}
                      >
                        {mode.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Full-width Spatial KPI Strip */}
            <div className="mt-10 grid grid-cols-2 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-[#0E0E14]/80 backdrop-blur-xl sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              {KPI_METRICS.map((metric) => (
                <div key={metric.label} className="p-6">
                  <div className="font-display text-2xl font-semibold tracking-tight text-zinc-50 tabular-nums sm:text-3xl">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-sm font-medium text-zinc-200">
                    {metric.label}
                  </div>
                  <div className="mt-0.5 text-xs text-zinc-400">{metric.context}</div>
                </div>
              ))}
            </div>
          </section>

          {/* 01. About & Embedded Spatial Shell */}
          <section id="about" className="border-t border-white/10 py-16 lg:py-24">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="space-y-5 lg:col-span-6">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-orange-400">
                    01. About Me · Heartcode Technologies
                  </p>
                  <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-50">
                    At the intersection of technology, creativity, education, and entrepreneurship.
                  </h2>
                </div>

                <p className="text-sm leading-relaxed text-zinc-300">
                  I operate across software and web development, UI/UX design, graphics design,
                  artificial intelligence, prompt engineering, digital marketing, content creation,
                  copywriting, technical writing, and creative storytelling.
                </p>

                <p className="text-sm leading-relaxed text-zinc-400">
                  As Founder & CEO of{' '}
                  <span className="font-medium text-zinc-100">Heartcode Technologies</span>, I help
                  individuals, startups, and businesses transform ambitious ideas into reality—while
                  mentoring young minds and sharing open STEM resources.
                </p>

                <SpatialCard intensity={4} className="p-5">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                    <div className="h-20 w-28 overflow-hidden rounded-xl bg-white p-2 flex items-center justify-center shrink-0">
                      <img
                        src={PROFILE.companyLogoImage}
                        alt="Heartcode Technologies"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-display text-base font-semibold text-zinc-100">
                        Heartcode Technologies
                      </h3>
                      <p className="text-xs leading-relaxed text-zinc-400">
                        Driven by a vision to build impactful digital solutions and inspire
                        innovation across software, AI, design, and EdTech.
                      </p>
                      <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium">
                        <a
                          href={PROFILE.flagshipSite}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-orange-400 hover:text-orange-300"
                        >
                          <Globe className="h-3.5 w-3.5" />
                          <span>myskoolcbt.netlify.app</span>
                        </a>
                        <a
                          href={PROFILE.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-zinc-300 hover:text-zinc-100"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>github.com/heartcode2010</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </SpatialCard>
              </div>

              <div className="lg:col-span-6">
                <EmbeddedTerminal
                  onExpand={() => setTerminalOpen(true)}
                  onCycleBackdrop={cycleBackdrop}
                  backdropMode={backdropMode}
                />
              </div>
            </div>
          </section>

          {/* 02. Live Signal Topology & 3D Stack */}
          <section id="capabilities" className="border-t border-white/10 py-16 lg:py-24 space-y-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="space-y-3">
                <p className="text-xs font-medium text-orange-400">
                  02. Interactive Architecture & Multidisciplinary Stack
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-50">
                  Engineering systems, creative design & strategy
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Filter technical and creative capabilities"
                className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0E0E14]/85 p-1 backdrop-blur-md"
              >
                {FILTER_OPTIONS.map((option) => {
                  const active = capabilityFilter === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCapabilityFilter(option.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-orange-500 text-zinc-950'
                          : 'text-zinc-400 hover:text-zinc-100'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <SystemTopology onSelectProject={(proj) => setActiveProject(proj)} />

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SkillGlobe />
              </div>

              <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0E0E14]/85 backdrop-blur-xl lg:col-span-7">
                {filteredCategories.map((category) => (
                  <div key={category.id} className="p-6">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="font-display text-lg font-semibold text-zinc-100">
                        {category.title}
                      </h3>
                      <span className="font-mono text-xs text-zinc-400 tabular-nums">
                        {category.items.length} skills
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-zinc-400">{category.summary}</p>
                    <p className="mt-4 font-mono text-xs leading-relaxed text-zinc-200">
                      {category.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 03. Graphics Design & UI/UX Craft Gallery */}
          <section id="designs" className="border-t border-white/10 py-16 lg:py-24">
            <div className="space-y-3">
              <p className="text-xs font-medium text-orange-400">
                03. Graphics Design & UI/UX Craft
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-50">
                Human-crafted visual identities, posters & interface systems
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">
                Beyond engineering, I craft brand marks, Swiss editorial posters, and tactile
                UI/UX design systems built on grid discipline and human storytelling.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              {DESIGN_WORKS.map((design) => (
                <SpatialCard key={design.id} intensity={6} className="group flex flex-col">
                  <button
                    type="button"
                    onClick={() => setActiveDesign(design)}
                    className={`aspect-[4/3] w-full overflow-hidden border-b border-white/10 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                      design.isLogoSpecimen ? 'bg-white p-10' : 'bg-[#07070A]'
                    }`}
                  >
                    <ResilientImage
                      src={design.image}
                      alt={design.title}
                      fallbackTitle={design.title}
                      className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.04] ${
                        design.isLogoSpecimen ? 'object-contain' : 'object-cover'
                      }`}
                    />
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-zinc-400">
                        <span className="text-orange-400">{design.discipline}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{design.year}</span>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-semibold text-zinc-100">
                        {design.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                        {design.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                      <div className="flex items-center gap-1.5">
                        {design.palette.map((hex) => (
                          <span
                            key={hex}
                            title={hex}
                            className="h-3.5 w-3.5 rounded-sm border border-white/20"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveDesign(design)}
                        className="text-xs font-semibold text-orange-400 hover:text-orange-300 transition-colors whitespace-nowrap shrink-0"
                      >
                        Inspect Design & Swatches
                      </button>
                    </div>
                  </div>
                </SpatialCard>
              ))}
            </div>
          </section>

          {/* 04. Published Book: The Complete Writing Economy */}
          <BookShowcase />

          {/* 05. Educational Communities: Science Zone & UNIFY */}
          <CommunitiesSection />

          {/* 06. Shipped Platforms & Real GitHub Repositories */}
          <section id="projects" className="border-t border-white/10 py-16 lg:py-24">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-3">
                <p className="text-xs font-medium text-orange-400">
                  06. Shipped Platforms & GitHub Repositories
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-50">
                  Production deployments from Heartcode Technologies
                </h2>
              </div>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 hover:text-orange-400 transition-colors whitespace-nowrap shrink-0"
              >
                <span>All repositories (@{PROFILE.githubHandle})</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {PROJECTS.map((project) => (
                <SpatialCard key={project.id} intensity={6} className="group flex flex-col">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-[#07070A] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                  >
                    {project.image ? (
                      <ResilientImage
                        src={project.image}
                        alt={project.title}
                        fallbackTitle={project.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col justify-between p-5">
                        <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400">
                          <span>{project.category}</span>
                          <span className="text-orange-400">{project.year}</span>
                        </div>
                        <pre className="overflow-hidden font-mono text-[11px] leading-5 text-zinc-300">
                          <code>{project.codePreview}</code>
                        </pre>
                        <div className="font-mono text-[11px] text-zinc-500">
                          Click to inspect system blueprint
                        </div>
                      </div>
                    )}
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-zinc-400">
                        <span className="text-orange-400">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-semibold text-zinc-100">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-6 space-y-4 border-t border-white/10 pt-4">
                      <p className="font-mono text-xs text-zinc-400">
                        {project.stack.join(' · ')}
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="text-xs font-semibold text-orange-400 hover:text-orange-300 transition-colors whitespace-nowrap"
                        >
                          Inspect Blueprint
                        </button>

                        <div className="flex items-center gap-3">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-medium text-zinc-200 hover:text-orange-400 transition-colors whitespace-nowrap"
                            >
                              <Globe className="h-3.5 w-3.5" />
                              <span>Live Site</span>
                            </a>
                          )}
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} on GitHub`}
                            className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors whitespace-nowrap"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>Repo</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </SpatialCard>
              ))}
            </div>
          </section>

          {/* 07. Experience */}
          <section id="experience" className="border-t border-white/10 py-16 lg:py-24">
            <div className="space-y-3">
              <p className="text-xs font-medium text-orange-400">07. Experience</p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-50">
                Leadership, education & engineering track record
              </h2>
            </div>

            <div className="mt-10 divide-y divide-white/10 border-t border-b border-white/10">
              {EXPERIENCES.map((exp) => (
                <div
                  key={`${exp.organization}-${exp.role}`}
                  className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:gap-8"
                >
                  <div className="lg:col-span-4 space-y-1">
                    <div className="font-display text-lg font-semibold text-zinc-100">
                      {exp.organization}
                    </div>
                    <div className="text-xs text-zinc-400">
                      {exp.period} · {exp.location}
                    </div>
                  </div>

                  <div className="lg:col-span-8 space-y-3">
                    <h3 className="font-display text-lg font-medium text-orange-400">
                      {exp.role}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-300">{exp.summary}</p>
                    <ul className="space-y-1.5 text-sm text-zinc-400">
                      {exp.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2.5">
                          <span className="text-zinc-500" aria-hidden="true">
                            —
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 08. Technical Essays */}
          <section id="writing" className="border-t border-white/10 py-16 lg:py-24">
            <div className="space-y-3">
              <p className="text-xs font-medium text-orange-400">08. Technical Essays</p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-50">
                Notes on AI architecture & cloud reliability
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {ARTICLES.map((article) => (
                <SpatialCard key={article.id} intensity={5}>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="flex h-full w-full flex-col justify-between p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs text-zinc-400">
                        <span className="text-orange-400">{article.topic}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="mt-3 font-display text-xl font-semibold text-zinc-100">
                        {article.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                        {article.summary}
                      </p>
                    </div>

                    <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-200">
                      <span>Read article</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-orange-400" />
                    </div>
                  </button>
                </SpatialCard>
              ))}
            </div>
          </section>

          {/* 09. Contact */}
          <section id="contact" className="border-t border-white/10 py-16 lg:py-24">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="space-y-6 lg:col-span-5">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-orange-400">09. Contact</p>
                  <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-50">
                    Partner with Heartcode Technologies.
                  </h2>
                  <p className="text-sm leading-relaxed text-zinc-400">
                    Available for software engineering, AI systems, graphics & UI/UX design,
                    technical writing, speaking, and mentorship.
                  </p>
                </div>

                <div className="space-y-4 border-t border-white/10 pt-6 text-sm">
                  <div>
                    <div className="text-xs text-zinc-400">Direct Email</div>
                    <div className="mt-1 flex flex-wrap items-center gap-3">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="font-medium text-zinc-100 hover:text-orange-400 transition-colors"
                      >
                        {PROFILE.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#0E0E14] px-2.5 py-1 text-xs font-medium text-zinc-300 hover:border-white/30 hover:text-zinc-100 transition-colors"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-orange-400" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="text-xs text-zinc-400">Company</div>
                    <div className="mt-1 font-medium text-zinc-200">{PROFILE.company}</div>
                  </div>

                  <div>
                    <div className="text-xs text-zinc-400">Channels & Communities</div>
                    <div className="mt-2 flex flex-wrap items-center gap-4 text-sm font-medium">
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-orange-400 transition-colors"
                      >
                        <Github className="h-4 w-4" />
                        <span>GitHub</span>
                      </a>
                      <a
                        href={PROFILE.flagshipSite}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-orange-400 transition-colors"
                      >
                        <Globe className="h-4 w-4" />
                        <span>MySkool CBT</span>
                      </a>
                      <a
                        href={COMMUNITIES[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-zinc-300 hover:text-orange-400 transition-colors"
                      >
                        <span>Science Zone</span>
                      </a>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-orange-400 transition-colors"
                      >
                        <Mail className="h-4 w-4" />
                        <span>Email</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <SpatialCard intensity={3} className="p-6 sm:p-8">
                  {formStatus === 'sent' ? (
                    <div className="space-y-4 py-8">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/15 text-orange-400">
                        <Check className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-xl font-semibold text-zinc-100">
                        Inquiry prepared for {PROFILE.shortName}
                      </h3>
                      <p className="text-sm leading-relaxed text-zinc-400">
                        Your message has been queued. For immediate direct contact, email{' '}
                        <a
                          href={`mailto:${PROFILE.email}`}
                          className="text-orange-400 underline underline-offset-4"
                        >
                          {PROFILE.email}
                        </a>
                        .
                      </p>
                      <button
                        type="button"
                        onClick={() => setFormStatus('idle')}
                        className="rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-zinc-200 hover:bg-white/5 transition-colors"
                      >
                        Send Another Message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-medium text-zinc-300"
                          >
                            Name
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            required
                            value={formName}
                            onChange={(e) => setFormName(e.target.value)}
                            placeholder="Your name"
                            className="mt-2 w-full rounded-lg border border-white/10 bg-[#07070A]/90 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-medium text-zinc-300"
                          >
                            Email
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            required
                            value={formEmail}
                            onChange={(e) => setFormEmail(e.target.value)}
                            placeholder="you@company.com"
                            className="mt-2 w-full rounded-lg border border-white/10 bg-[#07070A]/90 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-medium text-zinc-300"
                        >
                          Project or Collaboration Details
                        </label>
                        <textarea
                          id="contact-message"
                          rows={5}
                          required
                          value={formMessage}
                          onChange={(e) => setFormMessage(e.target.value)}
                          placeholder="Share software, design, writing, or community goals..."
                          className="mt-2 w-full rounded-lg border border-white/10 bg-[#07070A]/90 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <span className="text-xs text-zinc-400">
                          {PROFILE.company} · Typical response within 24 hours
                        </span>
                        <button
                          type="submit"
                          disabled={formStatus === 'sending'}
                          className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-orange-400 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
                        >
                          <Send className="h-4 w-4" />
                          <span>{formStatus === 'sending' ? 'Sending...' : 'Send Message'}</span>
                        </button>
                      </div>
                    </form>
                  )}
                </SpatialCard>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-white/10 py-8">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 text-xs text-zinc-400 sm:flex-row sm:items-center">
            <span>
              © {new Date().getFullYear()} {PROFILE.company} · {PROFILE.name} ({PROFILE.moniker})
            </span>
            <div className="flex flex-wrap items-center gap-6">
              <a href="#designs" className="hover:text-zinc-200 transition-colors">
                Designs
              </a>
              <a
                href={BOOK.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-200 transition-colors"
              >
                Book
              </a>
              <a
                href={PROFILE.flagshipSite}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-200 transition-colors"
              >
                MySkool CBT
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-200 transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </footer>
      </div>

      <SpatialDock
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenPalette={() => setPaletteOpen(true)}
        backdropMode={backdropMode}
        onCycleBackdrop={cycleBackdrop}
      />

      <TerminalModal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onCycleBackdrop={cycleBackdrop}
        backdropMode={backdropMode}
      />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenTerminal={() => setTerminalOpen(true)}
        onCycleBackdrop={cycleBackdrop}
        backdropMode={backdropMode}
        onSelectProject={(id) => {
          const found = PROJECTS.find((p) => p.id === id);
          if (found) setActiveProject(found);
        }}
      />
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      <ArticleModal article={activeArticle} onClose={() => setActiveArticle(null)} />
      <DesignStudioModal design={activeDesign} onClose={() => setActiveDesign(null)} />
    </div>
  );
}
