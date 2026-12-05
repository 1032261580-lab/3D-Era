import { ArrowUpRight, LayoutGrid, List, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import type { ArchitecturalProject, ProjectCategory } from '../data/projects';
import { PORTFOLIO_CATEGORIES, filterProjects, formatArea } from '../utils/portfolio';

interface PortfolioGridProps {
  projects: ArchitecturalProject[];
  onOpenProject: (project: ArchitecturalProject) => void;
}

export function PortfolioGrid({ projects, onOpenProject }: PortfolioGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | Exclude<ProjectCategory, 'Interior'>
  >('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'bento' | 'index'>('bento');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects = filterProjects(projects, selectedCategory, searchQuery);

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
  };

  return (
    <section
      id="projects"
      aria-label="Selected Architectural Renderings"
      className="bg-[#131317] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Section Heading & Controls */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#F4F0E8]/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs tracking-[0.08em] text-[#D2AF7F]">
              Selected Works · 2024–2026
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F0E8] sm:text-4xl [text-wrap:balance]">
              Architectural monographs &amp; 3D visualizations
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
                aria-label="Filter projects by title, location, or material"
                placeholder="Search title, city, material..."
                className="w-60 rounded-lg border border-[#F4F0E8]/15 bg-[#0B0B0D] py-2 pr-3 pl-9 text-xs text-[#F4F0E8] placeholder:text-[#7F7970] focus:border-[#C8A474] focus:outline-none"
              />
            </div>

            {/* View Toggle */}
            <div className="flex items-center rounded-lg border border-[#F4F0E8]/12 bg-[#0B0B0D] p-1">
              <button
                type="button"
                onClick={() => setViewMode('bento')}
                aria-label="Bento gallery view"
                aria-pressed={viewMode === 'bento'}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  viewMode === 'bento'
                    ? 'bg-[#1F1F26] text-[#F4F0E8]'
                    : 'text-[#8E877D] hover:text-[#F4F0E8]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                Gallery
              </button>
              <button
                type="button"
                onClick={() => setViewMode('index')}
                aria-label="Architectural index list view"
                aria-pressed={viewMode === 'index'}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  viewMode === 'index'
                    ? 'bg-[#1F1F26] text-[#F4F0E8]'
                    : 'text-[#8E877D] hover:text-[#F4F0E8]'
                }`}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
                Index
              </button>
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
            Showing {visibleProjects.length} of {projects.length} commissions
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
        ) : viewMode === 'bento' ? (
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
                      className={`relative w-full overflow-hidden bg-[#0D0D10] ${
                        isFeatured ? 'aspect-[16/9]' : 'aspect-[5/4]'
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

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#9C958B]">
                          <span className="font-medium text-[#D2AF7F]">{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.location}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{project.year}</span>
                        </div>

                        <div className="mt-2.5 flex items-start justify-between gap-4">
                          <h3 className="font-display text-xl font-semibold tracking-tight text-[#F4F0E8] transition-colors duration-200 group-hover:text-[#D2AF7F]">
                            {project.title}
                          </h3>
                          <ArrowUpRight
                            className="mt-1 h-4 w-4 shrink-0 text-[#8E877D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D2AF7F]"
                            aria-hidden="true"
                          />
                        </div>

                        <p className="mt-1.5 font-serif text-base italic text-[#B4ADA2]">
                          {project.subtitle}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-[#F4F0E8]/10 pt-4 text-xs text-[#9C958B]">
                        <span className="truncate pr-4">{project.renderEngine}</span>
                        <span className="font-mono tabular-nums whitespace-nowrap shrink-0 text-[#F4F0E8]">
                          {formatArea(project.areaSqm, 'sqm')}
                        </span>
                      </div>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </div>
        ) : (
          /* Clean Architectural Index List View */
          <div className="mt-10 divide-y divide-[#F4F0E8]/10 border-y border-[#F4F0E8]/12 bg-[#18181D]/60 px-2 sm:px-4">
            {visibleProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onOpenProject(project)}
                className="group grid w-full grid-cols-1 items-center gap-4 py-5 text-left transition-colors duration-200 hover:bg-[#1E1E25] md:grid-cols-12 md:px-3 focus-visible:outline-2 focus-visible:outline-[#D2AF7F]"
              >
                <div className="md:col-span-4">
                  <p className="font-display text-lg font-medium text-[#F4F0E8] transition-colors group-hover:text-[#D2AF7F]">
                    {project.title}
                  </p>
                  <p className="mt-0.5 font-serif text-sm italic text-[#9C958B]">
                    {project.subtitle}
                  </p>
                </div>
                <div className="text-xs text-[#B4ADA2] md:col-span-3">{project.location}</div>
                <div className="text-xs font-medium text-[#D2AF7F] md:col-span-2">
                  {project.category}
                </div>
                <div className="font-mono text-xs text-[#F4F0E8] tabular-nums md:col-span-2">
                  {formatArea(project.areaSqm, 'sqm')}
                </div>
                <div className="flex items-center justify-end gap-2 font-mono text-xs text-[#9C958B] tabular-nums md:col-span-1">
                  <span>{project.year}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#8E877D] group-hover:text-[#D2AF7F]"
                    aria-hidden="true"
                  />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
