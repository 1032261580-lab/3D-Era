import { ArrowDownToLine, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import type { ArchitecturalProject } from '../data/projects';
import { formatArea } from '../utils/portfolio';

interface FeaturedShowcaseProps {
  projects: ArchitecturalProject[];
  onInspectProject: (project: ArchitecturalProject) => void;
  onInquireSimilar: (project: ArchitecturalProject) => void;
}

export function FeaturedShowcase({
  projects,
  onInspectProject,
  onInquireSimilar,
}: FeaturedShowcaseProps) {
  const showcaseProjects = projects.slice(0, 4);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [dropKey, setDropKey] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const active = showcaseProjects[selectedIndex] ?? showcaseProjects[0];

  const handleSelectBuilding = (index: number) => {
    setSelectedIndex(index);
    setDropKey((k) => k + 1);
  };

  const handleReplayDrop = () => {
    setDropKey((k) => k + 1);
  };

  return (
    <section
      id="spotlight"
      aria-label="Signature Building Spotlight"
      className="bg-[#131317] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.08em] text-[#D2AF7F]">
              Architectural Building Spotlight
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F0E8] sm:text-4xl [text-wrap:balance]">
              True-to-life 3D visualizations of buildings designed for construction.
            </h2>
          </div>

          <button
            type="button"
            onClick={handleReplayDrop}
            className="inline-flex items-center gap-2 self-start rounded-lg border border-[#F4F0E8]/15 bg-[#18181D] px-4 py-2 text-xs font-medium text-[#F4F0E8] transition-colors duration-200 hover:border-[#C8A474] md:self-auto whitespace-nowrap shrink-0"
          >
            <ArrowDownToLine className="h-3.5 w-3.5 text-[#D2AF7F]" aria-hidden="true" />
            Replay Architectural Drop
          </button>
        </div>

        {/* Building Switcher Bar */}
        <div
          role="tablist"
          aria-label="Spotlight buildings"
          className="mt-8 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {showcaseProjects.map((project, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectBuilding(idx)}
                className={`flex flex-col rounded-xl border p-4 text-left transition-colors duration-200 ${
                  isSelected
                    ? 'border-[#C8A474] bg-[#1E1E25]'
                    : 'border-[#F4F0E8]/10 bg-[#0B0B0D]/80 hover:border-[#F4F0E8]/25 hover:bg-[#18181D]'
                }`}
              >
                <span className="font-mono text-[11px] text-[#D2AF7F] tabular-nums">
                  0{idx + 1}. {project.category}
                </span>
                <span className="mt-1 font-display text-base font-semibold text-[#F4F0E8]">
                  {project.title}
                </span>
                <span className="mt-0.5 text-xs text-[#9C958B]">{project.location}</span>
              </button>
            );
          })}
        </div>

        {/* Photorealistic Large-Scale 3D Building Frame */}
        <div className="mt-6 grid grid-cols-1 gap-8 rounded-xl border border-[#F4F0E8]/10 bg-[#18181D] p-5 lg:grid-cols-12 lg:items-stretch lg:p-6">
          <div className="relative flex items-center justify-center overflow-hidden rounded-lg border border-[#F4F0E8]/10 bg-[#0B0B0D] lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${active.id}-${dropKey}`}
                initial={{ opacity: 0, y: -40, scale: 1.02 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 14 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex h-full min-h-[380px] w-full items-center justify-center lg:min-h-[540px]"
              >
                {!failedImages[active.id] ? (
                  <img
                    src={active.imageUrl}
                    alt={`${active.title} — photorealistic 3D architectural visualization`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [active.id]: true }))
                    }
                    className="max-h-[540px] w-full object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1f1e1a] via-[#161512] to-[#0d0d0f]">
                    <span className="font-display text-xl text-[#F4F0E8]">{active.title}</span>
                  </div>
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 bg-gradient-to-t from-[#0B0B0D]/90 via-[#0B0B0D]/45 to-transparent px-5 pt-10 pb-4 text-xs text-[#F4F0E8]">
                  <span>{active.renderEngine}</span>
                  <span className="font-mono tabular-nums text-[#DFC49C]">
                    {active.buildStatus} · {formatArea(active.areaSqm, 'sqm')}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Designer Scope & Project Dossier */}
          <div className="flex flex-col justify-between py-2 lg:col-span-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#9C958B]">
                <span className="font-medium text-[#D2AF7F]">{active.buildStatus}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{active.year}</span>
              </div>

              <h3 className="mt-2 font-display text-2xl font-semibold text-[#F4F0E8]">
                {active.title}
              </h3>
              <p className="mt-1 font-serif text-lg italic text-[#B4ADA2]">{active.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#B4ADA2]">{active.summary}</p>

              <dl className="mt-6 divide-y divide-[#F4F0E8]/10 border-y border-[#F4F0E8]/10 text-xs">
                <div className="py-3">
                  <dt className="text-[#8E877D]">Designer Scope Delivered</dt>
                  <dd className="mt-1 font-medium text-[#F4F0E8]">{active.scopeDelivered}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-[#8E877D]">Structural System</dt>
                  <dd className="mt-1 text-[#B4ADA2]">{active.structuralSystem}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-[#8E877D]">Key Materials</dt>
                  <dd className="mt-1 text-[#B4ADA2]">{active.materials.slice(0, 3).join(' · ')}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row lg:flex-col">
              <button
                type="button"
                onClick={() => onInspectProject(active)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#EAE3D5] px-4 py-2.5 text-xs font-semibold text-[#0B0B0D] transition-colors duration-200 hover:bg-[#FFFFFF] whitespace-nowrap shrink-0"
              >
                Open Project Monograph
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onInquireSimilar(active)}
                className="inline-flex items-center justify-center rounded-lg border border-[#F4F0E8]/18 bg-[#0B0B0D] px-4 py-2.5 text-xs font-medium text-[#F4F0E8] transition-colors duration-200 hover:border-[#C8A474] whitespace-nowrap shrink-0"
              >
                Inquire About Similar Project
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
