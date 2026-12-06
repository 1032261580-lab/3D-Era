import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArchitecturalDivider } from './components/ArchitecturalDivider';
import { CommissionModal, type SubmittedInquiry } from './components/CommissionModal';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { InteriorSection } from './components/InteriorSection';
import { IntroLoader } from './components/IntroLoader';
import { MenuOverlay } from './components/MenuOverlay';
import { Navbar } from './components/Navbar';
import { PortfolioGrid } from './components/PortfolioGrid';
import { PracticeSection } from './components/PracticeSection';
import { ProjectLightbox } from './components/ProjectLightbox';
import {
  INTERIOR_PROJECTS,
  PROJECTS,
  type ArchitecturalProject,
} from './data/projects';
import { cycleProjectIndex } from './utils/portfolio';

const ALL_LIGHTBOX_PROJECTS: ArchitecturalProject[] = [...PROJECTS, ...INTERIOR_PROJECTS];

export default function App() {
  const [loaderReady, setLoaderReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [commissionOpen, setCommissionOpen] = useState(false);
  const [commissionTypology, setCommissionTypology] = useState('');
  const [submittedInquiries, setSubmittedInquiries] = useState<SubmittedInquiry[]>([]);
  const lenisRef = useRef<Lenis | null>(null);

  const isScrollLocked =
    !loaderReady || menuOpen || commissionOpen || Boolean(selectedProjectId);

  useEffect(() => {
    window.scrollTo(0, 0);
    const lenis = new Lenis({ smoothWheel: true });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const htmlEl = document.documentElement;
    if (isScrollLocked) {
      lenisRef.current?.stop();
      htmlEl.style.overflow = 'hidden';
    } else {
      lenisRef.current?.start();
      htmlEl.style.removeProperty('overflow');
    }

    return () => {
      htmlEl.style.removeProperty('overflow');
    };
  }, [isScrollLocked]);

  const handleNavigateSection = useCallback((href: string) => {
    const scrollExec = () => {
      if (href === '#top' || href === '#') {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }
      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -64 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    };

    window.setTimeout(scrollExec, 40);
  }, []);

  const selectedIndex = selectedProjectId
    ? ALL_LIGHTBOX_PROJECTS.findIndex((p) => p.id === selectedProjectId)
    : -1;
  const selectedProject: ArchitecturalProject | null =
    selectedIndex >= 0 ? ALL_LIGHTBOX_PROJECTS[selectedIndex] : null;

  const handleNavigateLightbox = (direction: 'prev' | 'next') => {
    if (selectedIndex < 0) return;
    const nextIdx = cycleProjectIndex(selectedIndex, ALL_LIGHTBOX_PROJECTS.length, direction);
    if (nextIdx >= 0) {
      setSelectedProjectId(ALL_LIGHTBOX_PROJECTS[nextIdx].id);
    }
  };

  const handleCommissionSimilar = (project: ArchitecturalProject) => {
    setSelectedProjectId(null);
    setCommissionTypology(
      project.category === 'Interior' ? 'Interior Architecture' : project.category,
    );
    setCommissionOpen(true);
  };

  const handleOpenGeneralCommission = () => {
    setCommissionTypology('');
    setCommissionOpen(true);
  };

  const handleOpenInteriorCommission = () => {
    setCommissionTypology('Interior Architecture');
    setCommissionOpen(true);
  };

  const handleCommissionSuccess = (inquiry: SubmittedInquiry) => {
    setSubmittedInquiries((prev) => [inquiry, ...prev]);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B0B0D] text-[#F4F0E8]">
        <IntroLoader onReady={() => setLoaderReady(true)} />

        <Navbar
          onOpenCommission={handleOpenGeneralCommission}
          onOpenMenu={() => setMenuOpen(true)}
          onNavigateSection={handleNavigateSection}
        />

        <main className="w-full overflow-x-clip">
          <HeroSection
            featuredProjects={[PROJECTS[0]]}
            ready={loaderReady}
            onSelectProject={(project) => setSelectedProjectId(project.id)}
            onNavigateSection={handleNavigateSection}
          />

          <ArchitecturalDivider backgroundColor="#0B0B0D" />

          <PortfolioGrid
            projects={PROJECTS}
            onOpenProject={(project) => setSelectedProjectId(project.id)}
          />

          <ArchitecturalDivider backgroundColor="#131317" />

          <InteriorSection
            projects={INTERIOR_PROJECTS}
            onOpenProject={(project) => setSelectedProjectId(project.id)}
            onInquireInterior={handleOpenInteriorCommission}
          />

          <ArchitecturalDivider backgroundColor="#0B0B0D" />

          <PracticeSection onOpenCommission={handleOpenGeneralCommission} />

          <ArchitecturalDivider backgroundColor="#131317" />
        </main>

        <FooterSection
          submittedInquiries={submittedInquiries}
          onSubmitSuccess={handleCommissionSuccess}
        />

        <MenuOverlay
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          onOpenCommission={handleOpenGeneralCommission}
          onNavigateSection={handleNavigateSection}
        />

        <ProjectLightbox
          project={selectedProject}
          onClose={() => setSelectedProjectId(null)}
          onNavigate={handleNavigateLightbox}
          onCommissionSimilar={handleCommissionSimilar}
        />

        <CommissionModal
          open={commissionOpen}
          defaultTypology={commissionTypology}
          onClose={() => setCommissionOpen(false)}
          onSubmitSuccess={handleCommissionSuccess}
        />
      </div>
    </MotionConfig>
  );
}
