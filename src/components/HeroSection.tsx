import { ArrowRight, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { HERO_METRICS, type ArchitecturalProject } from '../data/projects';
import { ClipWords, StackedLines } from './MotionPrimitives';

interface HeroSectionProps {
  featuredProjects: ArchitecturalProject[];
  ready?: boolean;
  onSelectProject: (project: ArchitecturalProject) => void;
  onNavigateSection?: (href: string) => void;
}

export function HeroSection({
  featuredProjects,
  ready = true,
  onSelectProject,
  onNavigateSection,
}: HeroSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const activeProject = featuredProjects[0];

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!onNavigateSection) return;
    e.preventDefault();
    onNavigateSection(href);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0B0B0D] pt-4 pb-12 lg:pt-6 lg:pb-14"
    >
      {/* Subtle Ambient Architectural Radial Glow & Hairline Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute top-12 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(200,164,116,0.09)_0%,rgba(200,164,116,0.02)_45%,transparent_72%)]" />
        <svg viewBox="0 0 1600 920" preserveAspectRatio="none" className="h-full w-full opacity-55">
          <line x1="0" y1="98" x2="1600" y2="98" stroke="rgba(244, 240, 232, 0.05)" strokeWidth="1" />
          <line x1="0" y1="775" x2="1600" y2="775" stroke="rgba(244, 240, 232, 0.05)" strokeWidth="1" />
          <line x1="800" y1="0" x2="800" y2="920" stroke="rgba(200, 164, 116, 0.07)" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Stylish Editorial Header Bar: Loader-Gated Clip-Mask Display Title + Stacked Subtitle */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#F4F0E8]/12 pb-4 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
            <h1 className="font-display text-3xl font-semibold leading-none tracking-[-0.025em] text-[#F4F0E8] sm:text-4xl lg:text-[2.6rem]">
              <ClipWords
                text="3D Era"
                trigger={ready}
                wordStaggerMs={140}
                durationMs={1050}
              />
            </h1>
            <span
              className="hidden h-4 w-px bg-[#C8A474]/45 sm:inline-block"
              aria-hidden="true"
            />
            <p className="font-serif text-lg italic tracking-[0.02em] text-[#DFC49C] sm:text-xl">
              <StackedLines
                lines={['Architecture and visualization']}
                trigger={ready}
                baseDelayMs={320}
                durationMs={900}
              />
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ type: 'spring', stiffness: 200, damping: 26, delay: 0.42 }}
            className="flex flex-wrap items-center gap-2.5 shrink-0"
          >
            <a
              href="#projects"
              onClick={(e) => handleAnchor(e, '#projects')}
              className="group inline-flex items-center gap-2 rounded-full bg-[#EAE3D5] px-5 py-2.5 text-xs font-semibold text-[#0B0B0D] transition-all duration-200 hover:bg-[#FFFFFF] hover:shadow-[0_0_24px_rgba(234,227,213,0.18)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D2AF7F]"
            >
              Explore Exterior
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              onClick={(e) => handleAnchor(e, '#contact')}
              className="inline-flex items-center gap-2 rounded-full border border-[#C8A474]/35 bg-[#15151A] px-5 py-2.5 text-xs font-medium text-[#F4F0E8] transition-colors duration-200 hover:border-[#C8A474] hover:bg-[#1B1B22] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D2AF7F]"
            >
              <Mail className="h-3.5 w-3.5 text-[#D2AF7F]" aria-hidden="true" />
              Contact the Designer
            </a>
          </motion.div>
        </div>

        {/* Full-Landscape Architectural Hero Stage — Single Uncropped Taj Coastal Plate */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ type: 'spring', stiffness: 185, damping: 26, delay: 0.2 }}
          className="mt-4"
        >
          <div className="relative rounded-[2rem] border border-[#C8A474]/22 bg-[#121216]/90 p-1.5 shadow-[0_36px_90px_-28px_rgba(0,0,0,0.92)] sm:p-2">
            {/* Architectural Bronze Corner Ticks */}
            <span aria-hidden="true" className="pointer-events-none absolute top-0 left-0 h-4 w-4 rounded-tl-[2rem] border-t border-l border-[#D2AF7F]/70" />
            <span aria-hidden="true" className="pointer-events-none absolute top-0 right-0 h-4 w-4 rounded-tr-[2rem] border-t border-r border-[#D2AF7F]/70" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 rounded-bl-[2rem] border-b border-l border-[#D2AF7F]/70" />
            <span aria-hidden="true" className="pointer-events-none absolute right-0 bottom-0 h-4 w-4 rounded-br-[2rem] border-r border-b border-[#D2AF7F]/70" />

            <button
              type="button"
              onClick={() => onSelectProject(activeProject)}
              aria-label={`Inspect ${activeProject.title} full-size architectural monograph`}
              className="group relative block aspect-[3/2] w-full overflow-hidden rounded-[1.5rem] border border-[#F4F0E8]/10 bg-[#0B0B0E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D2AF7F]"
            >
              {!failedImages[activeProject.id] ? (
                <img
                  src={activeProject.imageUrl}
                  alt={activeProject.title}
                  loading="eager"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [activeProject.id]: true }))
                  }
                  className="block h-full w-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:scale-[1.01]"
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
            </button>
          </div>

          {/* Caption Bar */}
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onSelectProject(activeProject)}
              className="group min-w-0 text-left focus-visible:outline-2 focus-visible:outline-[#D2AF7F]"
            >
              <div className="flex flex-wrap items-baseline gap-3">
                <span
                  className="font-mono text-xs tracking-[0.08em] text-[#D2AF7F] tabular-nums"
                  data-testid="hero-slide-index"
                >
                  01 / 01
                </span>
                <span className="h-3 w-px bg-[#F4F0E8]/20" aria-hidden="true" />
                <span className="font-serif text-xl italic tracking-wide text-[#F4F0E8] transition-colors duration-200 group-hover:text-[#DFC49C]">
                  {activeProject.title}
                </span>
              </div>
            </button>
          </div>
        </motion.div>

        {/* 2-Column Architectural Proof Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ type: 'spring', stiffness: 200, damping: 26, delay: 0.55 }}
          className="mt-7 grid max-w-lg grid-cols-2 gap-8 border-t border-[#F4F0E8]/10 pt-6"
        >
          {HERO_METRICS.map((metric) => (
            <div key={metric.label}>
              <p className="font-mono text-2xl font-semibold tracking-tight text-[#F4F0E8] tabular-nums sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-1 text-xs text-[#9C958B]">{metric.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
