import { ArrowUpRight, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import type { ArchitecturalProject, ProjectCategory } from '../data/projects';
import { PORTFOLIO_CATEGORIES, filterProjects } from '../utils/portfolio';
import { StackedLines } from './MotionPrimitives';

interface PortfolioGridProps {
  projects: ArchitecturalProject[];
  onOpenProject: (project: ArchitecturalProject) => void;
}

export function PortfolioGrid({ projects, onOpenProject }: PortfolioGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | Exclude<ProjectCategory, 'Interior' | 'Commercial'>
  >('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects = filterProjects(projects, selectedCategory, searchQuery);

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
  };

  return (
    <section
      id="projects"
      aria-label="Selected Exterior Renderings"
      className="bg-[#131317] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Section Heading & Controls */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#F4F0E8]/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs tracking-[0.08em] text-[#D2AF7F]">
              Exterior · 2024–2026
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F0E8] sm:text-4xl [text-wrap:balance]">
              <StackedLines
                inView
                lines={['Exterior architecture &', '3D visualizations']}
              />
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#8E877D]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Filter projects by name"
                placeholder="Search project name..."
                className="w-60 rounded-lg border border-[#F4F0E8]/15 bg-[#0B0B0D] py-2 pr-3 pl-9 text-xs text-[#F4F0E8] placeholder:text-[#7F7970] focus:border-[#C8A474] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Interactive Category Segmented Filter Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Project typologies"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#F4F0E8]/12 bg-[#0B0B0D] p-1"
          >
            {PORTFOLIO_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D2AF7F] ${
                  selectedCategory === category
                    ? 'bg-[#EAE3D5] text-[#0B0B0D]'
                    : 'text-[#A39D93] hover:text-[#F4F0E8]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <p className="font-mono text-xs text-[#9C958B] tabular-nums" data-testid="project-count">
            Showing {visibleProjects.length} of {projects.length} exterior projects
          </p>
        </div>

        {/* Empty State */}
        {visibleProjects.length === 0 ? (
          <div className="mt-12 rounded-xl border border-[#F4F0E8]/12 bg-[#18181D] p-12 text-center">
            <p className="font-display text-xl font-medium text-[#F4F0E8]">
              No architectural renderings match your current filter.
            </p>
            <p className="mt-2 text-sm text-[#9C958B]">
              Try clearing your search terms or switching back to all typologies.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#EAE3D5] px-4 py-2 text-xs font-semibold text-[#0B0B0D] hover:bg-[#FFFFFF]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          /* Media-first Large Architectural Gallery */
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project, index) => {
              const isFeatured =
                project.gridSpan === 'featured' && selectedCategory === 'All' && !searchQuery;
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.55,
                    delay: Math.min(index * 0.06, 0.24),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group overflow-hidden rounded-xl border border-[#F4F0E8]/10 bg-[#18181D] transition-colors duration-300 hover:border-[#C8A474]/45 ${
                    isFeatured ? 'md:col-span-2' : 'col-span-1'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    aria-label={`Open monograph for ${project.title}`}
                    className="flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-[#D2AF7F]"
                  >
                    <div
                      className={`relative w-full flex-1 overflow-hidden bg-[#0D0D10] ${
                        isFeatured ? 'aspect-[16/9]' : 'min-h-[280px]'
                      }`}
                    >
                      {!failedImages[project.id] ? (
                        <img
                          src={project.imageUrl}
                          alt={`${project.title} architectural 3D render`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                          }
                          className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025] ${
                            project.imagePosition ?? 'object-center'
                          }`}
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1f1e1a] via-[#161512] to-[#0d0d0f] p-6">
                          <span className="font-display text-lg text-[#F4F0E8]">
                            {project.title}
                          </span>
                        </div>
                      )}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/45 via-transparent to-transparent opacity-35 transition-opacity duration-300 group-hover:opacity-15" />
                    </div>

                    <div className="flex items-center justify-between gap-4 px-6 py-5">
                      <h3 className="font-display text-lg font-semibold tracking-tight text-[#F4F0E8] transition-colors duration-200 group-hover:text-[#D2AF7F]">
                        {project.title}
                      </h3>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#8E877D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D2AF7F]"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
