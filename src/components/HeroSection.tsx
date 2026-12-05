import { ArrowUpRight, ChevronLeft, ChevronRight, Mail, Pause, Play } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { HERO_METRICS, type ArchitecturalProject } from '../data/projects';
import { cycleProjectIndex } from '../utils/portfolio';

export const HERO_SLIDE_DURATION_MS = 3000;

interface HeroSectionProps {
  featuredProjects: ArchitecturalProject[];
  paused?: boolean;
  onSelectProject: (project: ArchitecturalProject) => void;
}

export function HeroSection({
  featuredProjects,
  paused = false,
  onSelectProject,
}: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeProject = featuredProjects[activeSlide] ?? featuredProjects[0];
  const effectivelyPaused = isUserPaused || paused || featuredProjects.length <= 1;

  useEffect(() => {
    if (effectivelyPaused) return;
    const timer = window.setTimeout(() => {
      setActiveSlide((prev) => cycleProjectIndex(prev, featuredProjects.length, 'next'));
    }, HERO_SLIDE_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [activeSlide, effectivelyPaused, featuredProjects.length]);

  const handleCycle = (dir: 'prev' | 'next') => {
    setActiveSlide((prev) => cycleProjectIndex(prev, featuredProjects.length, dir));
  };

  return (
    <section className="relative overflow-hidden bg-[#0B0B0D] pt-4 pb-10 lg:pt-5 lg:pb-12">
      {/* Subtle Dark Gallery Datum Hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <svg viewBox="0 0 1600 920" preserveAspectRatio="none" className="h-full w-full opacity-60">
          <line x1="0" y1="100" x2="1600" y2="100" stroke="rgba(244, 240, 232, 0.05)" strokeWidth="1" />
          <line x1="0" y1="760" x2="1600" y2="760" stroke="rgba(244, 240, 232, 0.05)" strokeWidth="1" />
          <line x1="800" y1="0" x2="800" y2="920" stroke="rgba(200, 164, 116, 0.07)" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Compact Top Editorial Monograph Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-3 border-b border-[#F4F0E8]/10 pb-3.5 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.08em] text-[#D2AF7F]">
              Mumbai, India · Architectural &amp; Interior 3D Studio · Led by Teena Suthar
            </p>
            <h1 className="mt-1.5 font-display text-xl font-semibold leading-tight tracking-tight text-[#F4F0E8] sm:text-2xl lg:text-[1.85rem] [text-wrap:balance]">
              Realizing unbuilt architecture in photorealistic detail.
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#EAE3D5] px-4 py-2 text-xs font-semibold text-[#0B0B0D] transition-colors duration-200 hover:bg-[#FFFFFF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D2AF7F]"
            >
              Explore Selected Works
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-[#F4F0E8]/18 bg-[#18181D] px-4 py-2 text-xs font-medium text-[#F4F0E8] transition-colors duration-200 hover:border-[#C8A474]/65 hover:bg-[#1E1E24] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D2AF7F]"
            >
              <Mail className="h-3.5 w-3.5 text-[#D2AF7F]" aria-hidden="true" />
              Contact the Designer
            </a>
          </div>
        </motion.div>

        {/* Viewport-Fitted Uncropped Singular Photo Stage (3s dwell per slide) */}
        <div className="mt-3.5">
          <button
            type="button"
            onClick={() => onSelectProject(activeProject)}
            aria-label={`Inspect ${activeProject.title} full-size architectural monograph`}
            className="group relative flex h-[320px] w-full items-center justify-center overflow-hidden rounded-xl border border-[#F4F0E8]/12 bg-[#0E0E12] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.85)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D2AF7F] sm:h-[460px] lg:h-[calc(100svh-245px)] lg:min-h-[420px] lg:max-h-[760px]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, scale: 1.008 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full w-full items-center justify-center p-0"
              >
                {!failedImages[activeProject.id] ? (
                  <img
                    src={activeProject.imageUrl}
                    alt={`${activeProject.title} — ${activeProject.subtitle}`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [activeProject.id]: true }))
                    }
                    className="block h-full w-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.01]"
                  />
                ) : (
                  <div
                    className={`flex h-full w-full flex-col justify-end bg-gradient-to-br ${activeProject.fallbackGradient} p-8`}
                  >
                    <p className="font-display text-2xl font-medium text-[#F4F0E8]">
                      {activeProject.title}
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Subtle 3-second dwell progress hairline along bottom frame edge */}
            {!effectivelyPaused && (
              <motion.div
                key={`progress-${activeSlide}`}
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: HERO_SLIDE_DURATION_MS / 1000, ease: 'linear' }}
                className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-[#C8A474]/80"
              />
            )}
          </button>

          {/* Clean Caption, Direct Slide Selectors & 3s Playback Controls */}
          <div className="mt-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => onSelectProject(activeProject)}
              className="min-w-0 text-left focus-visible:outline-2 focus-visible:outline-[#D2AF7F]"
            >
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span
                  className="font-mono text-xs text-[#D2AF7F] tabular-nums"
                  data-testid="hero-slide-index"
                >
                  0{activeSlide + 1} / 0{featuredProjects.length}
                </span>
                <span className="font-display text-base font-semibold text-[#F4F0E8] hover:underline hover:decoration-[#C8A474] hover:underline-offset-4">
                  {activeProject.title}
                </span>
                <span className="hidden text-xs text-[#8E877D] sm:inline" aria-hidden="true">
                  ·
                </span>
                <span className="text-xs text-[#B4ADA2]">
                  {activeProject.category} · {activeProject.location} · {activeProject.year}
                </span>
              </div>
              <p className="mt-0.5 truncate font-serif text-base italic text-[#B4ADA2]">
                {activeProject.subtitle}
              </p>
            </button>

            <div className="flex items-center gap-2 shrink-0">
              {/* Slide indicator dots */}
              <div className="mr-1 hidden items-center gap-1.5 sm:flex" role="tablist" aria-label="Featured architectural plates">
                {featuredProjects.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeSlide}
                    aria-label={`Show ${item.title}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-1.5 rounded-sm transition-all duration-300 ${
                      idx === activeSlide
                        ? 'w-6 bg-[#D2AF7F]'
                        : 'w-2.5 bg-[#F4F0E8]/20 hover:bg-[#F4F0E8]/45'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setIsUserPaused((prev) => !prev)}
                aria-label={isUserPaused ? 'Resume 3 second slideshow' : 'Pause slideshow'}
                aria-pressed={isUserPaused}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#F4F0E8]/15 bg-[#18181D] text-[#F4F0E8] transition-colors duration-200 hover:border-[#C8A474] focus-visible:outline-2 focus-visible:outline-[#D2AF7F]"
              >
                {isUserPaused ? (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCycle('prev')}
                aria-label="Previous featured rendering"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#F4F0E8]/15 bg-[#18181D] text-[#F4F0E8] transition-colors duration-200 hover:border-[#C8A474] focus-visible:outline-2 focus-visible:outline-[#D2AF7F]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleCycle('next')}
                aria-label="Next featured rendering"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#F4F0E8]/15 bg-[#18181D] text-[#F4F0E8] transition-colors duration-200 hover:border-[#C8A474] focus-visible:outline-2 focus-visible:outline-[#D2AF7F]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Architectural Proof Metrics */}
        <div className="mt-6 grid grid-cols-2 gap-6 border-t border-[#F4F0E8]/10 pt-5 lg:grid-cols-4">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label}>
              <p className="font-mono text-2xl font-semibold tracking-tight text-[#F4F0E8] tabular-nums sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-1 text-xs text-[#9C958B]">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
