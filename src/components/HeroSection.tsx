import { ArrowUpRight, ChevronLeft, ChevronRight, Mail } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { HERO_METRICS, type ArchitecturalProject } from '../data/projects';

interface HeroSectionProps {
  featuredProjects: ArchitecturalProject[];
  onSelectProject: (project: ArchitecturalProject) => void;
}

export function HeroSection({ featuredProjects, onSelectProject }: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const activeProject = featuredProjects[activeSlide] ?? featuredProjects[0];

  const handleCycle = (dir: 'prev' | 'next') => {
    setActiveSlide((prev) =>
      dir === 'next'
        ? (prev + 1) % featuredProjects.length
        : (prev - 1 + featuredProjects.length) % featuredProjects.length,
    );
  };

  return (
    <section className="relative overflow-hidden bg-[#0B0B0D] pt-6 pb-12 lg:pt-8 lg:pb-14">
      {/* Subtle Dark Gallery Datum Hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <svg viewBox="0 0 1600 920" preserveAspectRatio="none" className="h-full w-full opacity-60">
          <line x1="0" y1="120" x2="1600" y2="120" stroke="rgba(244, 240, 232, 0.05)" strokeWidth="1" />
          <line x1="0" y1="760" x2="1600" y2="760" stroke="rgba(244, 240, 232, 0.05)" strokeWidth="1" />
          <line x1="800" y1="0" x2="800" y2="920" stroke="rgba(200, 164, 116, 0.07)" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Top Editorial Monograph Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-4 border-b border-[#F4F0E8]/10 pb-5 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.08em] text-[#D2AF7F]">
              Mumbai, India · Architectural &amp; Interior 3D Studio · Led by Teena Suthar
            </p>
            <h1 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-tight text-[#F4F0E8] sm:text-3xl lg:text-[2.25rem] [text-wrap:balance]">
              Realizing unbuilt architecture in photorealistic detail.
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#EAE3D5] px-5 py-2.5 text-xs font-semibold text-[#0B0B0D] transition-colors duration-200 hover:bg-[#FFFFFF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D2AF7F]"
            >
              Explore Selected Works
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-[#F4F0E8]/18 bg-[#18181D] px-5 py-2.5 text-xs font-medium text-[#F4F0E8] transition-colors duration-200 hover:border-[#C8A474]/65 hover:bg-[#1E1E24] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D2AF7F]"
            >
              <Mail className="h-3.5 w-3.5 text-[#D2AF7F]" aria-hidden="true" />
              Contact the Designer
            </a>
          </div>
        </motion.div>

        {/* Full-Sized Uncropped Hero Architectural Plate */}
        <div className="mt-5">
          <button
            type="button"
            onClick={() => onSelectProject(activeProject)}
            aria-label={`Inspect ${activeProject.title} full-size architectural monograph`}
            className="group relative block w-full overflow-hidden rounded-xl border border-[#F4F0E8]/12 bg-[#131317] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.85)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D2AF7F]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, scale: 1.01 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full bg-[#0E0E12]"
              >
                {!failedImages[activeProject.id] ? (
                  <img
                    src={activeProject.imageUrl}
                    alt={`${activeProject.title} — ${activeProject.subtitle}`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [activeProject.id]: true }))
                    }
                    className="mx-auto block h-auto max-h-[820px] w-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.01]"
                  />
                ) : (
                  <div
                    className={`flex aspect-[3/2] w-full flex-col justify-end bg-gradient-to-br ${activeProject.fallbackGradient} p-8`}
                  >
                    <p className="font-display text-2xl font-medium text-[#F4F0E8]">
                      {activeProject.title}
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </button>

          {/* Clean Plate Caption & Gallery Navigation Strip Below Image */}
          <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => onSelectProject(activeProject)}
              className="min-w-0 text-left focus-visible:outline-2 focus-visible:outline-[#D2AF7F]"
            >
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className="font-mono text-xs text-[#D2AF7F] tabular-nums">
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
              <p className="mt-1 font-serif text-base italic text-[#B4ADA2]">
                {activeProject.subtitle}
              </p>
            </button>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleCycle('prev')}
                aria-label="Previous featured rendering"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#F4F0E8]/15 bg-[#18181D] text-[#F4F0E8] transition-colors duration-200 hover:border-[#C8A474] focus-visible:outline-2 focus-visible:outline-[#D2AF7F]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleCycle('next')}
                aria-label="Next featured rendering"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#F4F0E8]/15 bg-[#18181D] text-[#F4F0E8] transition-colors duration-200 hover:border-[#C8A474] focus-visible:outline-2 focus-visible:outline-[#D2AF7F]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Architectural Proof Metrics */}
        <div className="mt-7 grid grid-cols-2 gap-6 border-t border-[#F4F0E8]/10 pt-6 lg:grid-cols-4">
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
