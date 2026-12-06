import { ArrowUpRight, ChevronLeft, ChevronRight, Layers, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ArchitecturalProject } from '../data/projects';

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
      <div className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-[#F4F0E8]/15 bg-[#16161B] shadow-2xl">
        {/* Top Modal Header — Project Name Only */}
        <div className="flex items-center justify-between gap-4 border-b border-[#F4F0E8]/12 bg-[#111115] px-6 py-4">
          <h2 className="truncate font-display text-xl font-semibold text-[#F4F0E8] sm:text-2xl">
            {project.title}
          </h2>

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

        {/* Full Render Viewport + Wireframe Comparison + Inquiry CTA */}
        <div className="overflow-y-auto bg-[#111115] p-5 sm:p-6">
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
              <div className="relative">
                <span className="rounded bg-[#0E0E12]/90 px-2 py-0.5 font-mono text-[11px] font-medium text-[#F4F0E8] backdrop-blur-[2px]">
                  ORTHOGRAPHIC ARCHITECTURAL PASS
                </span>
              </div>
              <div className="relative">
                <span className="inline-block rounded bg-[#0E0E12]/90 px-2 py-0.5 font-mono text-[11px] font-medium text-[#D2AF7F] backdrop-blur-[2px]">
                  {project.title}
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
                  alt={project.title}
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

          {/* Bottom Controls Row: Render Pass Comparison Slider + Commission CTA */}
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-1 flex-col gap-2 rounded-lg border border-[#F4F0E8]/12 bg-[#18181D] p-3.5 sm:flex-row sm:items-center sm:justify-between">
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

            <button
              type="button"
              onClick={() => onCommissionSimilar(project)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#EAE3D5] px-5 py-3.5 text-xs font-semibold text-[#0B0B0D] transition-colors duration-200 hover:bg-[#FFFFFF] whitespace-nowrap shrink-0"
            >
              Commission Similar Project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
