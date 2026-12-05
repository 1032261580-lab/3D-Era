import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import type { ArchitecturalProject, InteriorSpaceGroup } from '../data/projects';
import {
  INTERIOR_SPACE_GROUPS,
  filterInteriorProjects,
  formatArea,
} from '../utils/portfolio';

interface InteriorSectionProps {
  projects: ArchitecturalProject[];
  onOpenProject: (project: ArchitecturalProject) => void;
  onInquireInterior: () => void;
}

export function InteriorSection({
  projects,
  onOpenProject,
  onInquireInterior,
}: InteriorSectionProps) {
  const [selectedGroup, setSelectedGroup] = useState<'All Spaces' | InteriorSpaceGroup>('All Spaces');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects = filterInteriorProjects(projects, selectedGroup);

  const getColSpanClass = (index: number, total: number) => {
    if (total === 1) return 'md:col-span-2 lg:col-span-6';
    if (total === 2) return 'md:col-span-1 lg:col-span-3';
    if (total === 3) return 'md:col-span-1 lg:col-span-2';
    // Balanced 7-card architectural cadence: 2 wide (3+3) -> 3 studio (2+2+2) -> 2 wide (3+3)
    if (index < 2 || index >= 5) {
      return 'md:col-span-1 lg:col-span-3';
    }
    return 'md:col-span-1 lg:col-span-2';
  };

  return (
    <section
      id="interiors"
      aria-label="Interior Architecture & 3D Visualizations"
      className="bg-[#0B0B0D] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Editorial Section Heading */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#F4F0E8]/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.08em] text-[#D2AF7F]">
              Interior Architecture &amp; 3D Visualization · Led by Kapil Mewada
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F0E8] sm:text-4xl [text-wrap:balance]">
              Clubhouse interiors &amp; bespoke spatial atmospheres
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#B4ADA2]">
              Photorealistic 3D interior spaces modeled in Mumbai across private lounges, banquet halls, mindful wellness sanctuaries, reading libraries, and youth play studios.
            </p>
          </div>

          <button
            type="button"
            onClick={onInquireInterior}
            className="inline-flex items-center gap-2 self-start rounded-lg border border-[#F4F0E8]/20 bg-[#18181D] px-4 py-2.5 text-xs font-semibold text-[#F4F0E8] transition-colors duration-200 hover:border-[#C8A474] hover:bg-[#1E1E25] lg:self-auto whitespace-nowrap shrink-0"
          >
            Inquire Interior 3D
            <ArrowUpRight className="h-3.5 w-3.5 text-[#D2AF7F]" aria-hidden="true" />
          </button>
        </div>

        {/* Spatial Zone Segmented Filter + Count */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Interior space categories"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#F4F0E8]/12 bg-[#131317] p-1"
          >
            {INTERIOR_SPACE_GROUPS.map((group) => (
              <button
                key={group}
                type="button"
                role="tab"
                aria-selected={selectedGroup === group}
                onClick={() => setSelectedGroup(group)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D2AF7F] ${
                  selectedGroup === group
                    ? 'bg-[#EAE3D5] text-[#0B0B0D]'
                    : 'text-[#A39D93] hover:text-[#F4F0E8]'
                }`}
              >
                {group}
              </button>
            ))}
          </div>

          <p className="font-mono text-xs text-[#9C958B] tabular-nums" data-testid="interior-count">
            Showing {visibleProjects.length} of {projects.length} interior spaces
          </p>
        </div>

        {/* Balanced Architectural Interior 3D Grid — 2:1 natural framing */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-6">
          {visibleProjects.map((space, index) => (
            <motion.article
              key={space.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.55,
                delay: Math.min(index * 0.05, 0.24),
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group overflow-hidden rounded-xl border border-[#F4F0E8]/10 bg-[#15151A] transition-colors duration-300 hover:border-[#C8A474]/45 ${getColSpanClass(
                index,
                visibleProjects.length,
              )}`}
            >
              <button
                type="button"
                onClick={() => onOpenProject(space)}
                aria-label={`Open interior 3D monograph for ${space.title}`}
                className="flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-[#D2AF7F]"
              >
                <div className="relative aspect-[2/1] w-full overflow-hidden bg-[#0D0D10]">
                  {!failedImages[space.id] ? (
                    <img
                      src={space.imageUrl}
                      alt={`${space.title} interior 3D visualization`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [space.id]: true }))
                      }
                      className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025] ${
                        space.imagePosition ?? 'object-center'
                      }`}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1f1e1a] via-[#161512] to-[#0d0d0f] p-6">
                      <span className="font-display text-lg text-[#F4F0E8]">
                        {space.title}
                      </span>
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/35 via-transparent to-transparent opacity-30 transition-opacity duration-300 group-hover:opacity-10" />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#9C958B]">
                      <span className="font-medium text-[#D2AF7F]">
                        {space.interiorGroup ?? 'Interior'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{space.location}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{space.year}</span>
                    </div>

                    <div className="mt-2.5 flex items-start justify-between gap-4">
                      <h3 className="font-display text-xl font-semibold tracking-tight text-[#F4F0E8] transition-colors duration-200 group-hover:text-[#D2AF7F]">
                        {space.title}
                      </h3>
                      <ArrowUpRight
                        className="mt-1 h-4 w-4 shrink-0 text-[#8E877D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D2AF7F]"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="mt-1.5 font-serif text-base italic text-[#B4ADA2]">
                      {space.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#F4F0E8]/10 pt-4 text-xs text-[#9C958B]">
                    <span className="truncate pr-4">{space.materials.slice(0, 2).join(' · ')}</span>
                    <span className="font-mono tabular-nums whitespace-nowrap shrink-0 text-[#F4F0E8]">
                      {formatArea(space.areaSqm, 'sqm')}
                    </span>
                  </div>
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
