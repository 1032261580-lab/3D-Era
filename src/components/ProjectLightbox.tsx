import { ArrowUpRight, ChevronLeft, ChevronRight, Layers, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ArchitecturalProject } from '../data/projects';
import { formatArea, type AreaUnit } from '../utils/portfolio';

interface ProjectLightboxProps {
  project: ArchitecturalProject | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  onCommissionSimilar: (project: ArchitecturalProject) => void;
}

export function ProjectLightbox({
  project,
  onClose,
  onNavigate,
  onCommissionSimilar,
}: ProjectLightboxProps) {
  const [compareSplit, setCompareSplit] = useState(100);
  const [areaUnit, setAreaUnit] = useState<AreaUnit>('sqm');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setCompareSplit(100);
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate('next');
      if (e.key === 'ArrowLeft') onNavigate('prev');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} Architectural Monograph`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050507]/82 p-4 backdrop-blur-md sm:p-6 lg:p-10"
    >
      <div className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-[#F4F0E8]/15 bg-[#16161B] shadow-2xl">
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#F4F0E8]/12 bg-[#111115] px-6 py-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#9C958B]">
              <span className="font-medium text-[#D2AF7F]">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.location}</span>
              <span aria-hidden="true">·</span>
              <span>{project.buildStatus}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.coordinates}</span>
            </div>
            <h2 className="mt-1 truncate font-display text-xl font-semibold text-[#F4F0E8] sm:text-2xl">
              {project.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('prev')}
              aria-label="Previous project"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#F4F0E8]/15 bg-[#1B1B21] text-[#F4F0E8] hover:border-[#C8A474] focus-visible:outline-2 focus-visible:outline-[#D2AF7F]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('next')}
              aria-label="Next project"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#F4F0E8]/15 bg-[#1B1B21] text-[#F4F0E8] hover:border-[#C8A474] focus-visible:outline-2 focus-visible:outline-[#D2AF7F]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project monograph"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#F4F0E8]/15 bg-[#1B1B21] text-[#F4F0E8] hover:border-[#C8A474] focus-visible:outline-2 focus-visible:outline-[#D2AF7F]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Split */}
        <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
          {/* Interactive Render / Orthographic Elevation Comparison Viewport */}
          <div className="flex flex-col border-b border-[#F4F0E8]/10 bg-[#111115] p-5 lg:col-span-7 lg:border-r lg:border-b-0">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#F4F0E8]/12 bg-[#0B0B0D]">
              {/* Base Dark Architectural Drafting Blueprint Layer */}
              <div className="absolute inset-0 z-0 flex flex-col justify-between bg-[#0E0E12] p-6">
                {!imgFailed && (
                  <img
                    src={project.imageUrl}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-contain opacity-20 grayscale contrast-125"
                  />
                )}
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
                  viewBox="0 0 800 500"
                  preserveAspectRatio="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <pattern id="archGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                      <path
                        d="M 32 0 L 0 0 0 32"
                        fill="none"
                        stroke="rgba(244,240,232,0.1)"
                        strokeWidth="0.75"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#archGrid)" />
                  <line
                    x1="0"
                    y1="192"
                    x2="800"
                    y2="192"
                    stroke="rgba(210,175,127,0.45)"
                    strokeWidth="1"
                    strokeDasharray="6 4"
                  />
                  <line
                    x1="0"
                    y1="320"
                    x2="800"
                    y2="320"
                    stroke="rgba(244,240,232,0.22)"
                    strokeWidth="1"
                  />
                  <line
                    x1="288"
                    y1="0"
                    x2="288"
                    y2="500"
                    stroke="rgba(210,175,127,0.35)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                </svg>
                <div className="relative flex justify-between gap-2 font-mono text-[11px] font-medium text-[#F4F0E8]">
                  <span className="rounded bg-[#0E0E12]/90 px-2 py-0.5 backdrop-blur-[2px]">
                    ORTHOGRAPHIC ARCHITECTURAL PASS
                  </span>
                  <span className="rounded bg-[#0E0E12]/90 px-2 py-0.5 backdrop-blur-[2px]">
                    {project.coordinates}
                  </span>
                </div>
                <div className="relative">
                  <span className="inline-block rounded bg-[#0E0E12]/90 px-2 py-0.5 font-mono text-[11px] font-medium text-[#D2AF7F] backdrop-blur-[2px]">
                    {project.structuralSystem}
                  </span>
                </div>
              </div>

              {/* Clipped Final 8K Ray-Traced Render Layer (uncropped object-contain) */}
              <div
                className="absolute inset-0 z-10 overflow-hidden bg-[#0B0B0D]"
                style={{ clipPath: `inset(0 ${100 - compareSplit}% 0 0)` }}
              >
                {!imgFailed ? (
                  <img
                    src={project.imageUrl}
                    alt={`${project.title} final photorealistic 3D rendering`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1f1e1a] via-[#161512] to-[#0d0d0f]">
                    <span className="font-display text-xl text-[#F4F0E8]">{project.title}</span>
                  </div>
                )}
              </div>

              {/* Split Line Indicator */}
              {compareSplit > 0 && compareSplit < 100 && (
                <div
                  className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-[#D2AF7F]"
                  style={{ left: `${compareSplit}%` }}
                />
              )}
            </div>

            {/* Render Pass Comparison Slider */}
            <div className="mt-4 flex flex-col gap-2 rounded-lg border border-[#F4F0E8]/12 bg-[#18181D] p-3.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 text-xs text-[#F4F0E8]">
                <Layers className="h-4 w-4 text-[#D2AF7F]" aria-hidden="true" />
                <label htmlFor="render-compare-slider" className="font-medium">
                  Render Pass Comparison
                </label>
              </div>
              <div className="flex flex-1 items-center gap-3 sm:max-w-xs">
                <span className="text-[11px] text-[#9C958B] whitespace-nowrap">Wireframe</span>
                <input
                  id="render-compare-slider"
                  type="range"
                  min={0}
                  max={100}
                  value={compareSplit}
                  onChange={(e) => setCompareSplit(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer accent-[#D2AF7F]"
                />
                <span className="text-[11px] font-medium text-[#F4F0E8] whitespace-nowrap">8K Final</span>
              </div>
            </div>
          </div>

          {/* Architectural Dossier Column */}
          <div className="flex flex-col justify-between bg-[#16161B] p-6 lg:col-span-5">
            <div>
              <p className="font-serif text-xl italic text-[#D2AF7F]">{project.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#B4ADA2]">
                {project.architecturalNarrative}
              </p>

              {/* Tabular Architectural Specification Grid */}
              <dl className="mt-6 divide-y divide-[#F4F0E8]/10 border-y border-[#F4F0E8]/10 text-xs">
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-[#8E877D] shrink-0">Client</dt>
                  <dd className="text-right font-medium text-[#F4F0E8]">{project.client}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-[#8E877D] shrink-0">Designer Scope</dt>
                  <dd className="text-right text-[#B4ADA2]">{project.scopeDelivered}</dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="text-[#8E877D]">Gross Floor Area</dt>
                  <dd className="flex items-center gap-2">
                    <span className="font-mono font-medium text-[#F4F0E8] tabular-nums">
                      {formatArea(project.areaSqm, areaUnit)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAreaUnit((u) => (u === 'sqm' ? 'sqft' : 'sqm'))}
                      className="rounded border border-[#F4F0E8]/20 px-1.5 py-0.5 font-mono text-[10px] text-[#B4ADA2] hover:border-[#C8A474] hover:text-[#F4F0E8]"
                    >
                      {areaUnit === 'sqm' ? 'sq ft' : 'm²'}
                    </button>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-[#8E877D] shrink-0">Structure</dt>
                  <dd className="text-right text-[#B4ADA2]">{project.structuralSystem}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-[#8E877D] shrink-0">Engine</dt>
                  <dd className="text-right text-[#B4ADA2]">{project.renderEngine}</dd>
                </div>
              </dl>

              <div className="mt-5">
                <h3 className="text-xs font-medium text-[#8E877D]">Primary Material Palette</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#B4ADA2]">
                  {project.materials.join(' · ')}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#F4F0E8]/10 pt-5">
              <button
                type="button"
                onClick={() => onCommissionSimilar(project)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#EAE3D5] px-4 py-2.5 text-xs font-semibold text-[#0B0B0D] transition-colors duration-200 hover:bg-[#FFFFFF] whitespace-nowrap shrink-0"
              >
                Commission Similar Project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
