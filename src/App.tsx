import { MotionConfig } from 'motion/react';
import { useState } from 'react';
import { ArchitecturalDivider } from './components/ArchitecturalDivider';
import { CommissionModal, type SubmittedInquiry } from './components/CommissionModal';
import { FeaturedShowcase } from './components/FeaturedShowcase';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { InteriorSection } from './components/InteriorSection';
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
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [commissionOpen, setCommissionOpen] = useState(false);
  const [commissionTypology, setCommissionTypology] = useState('');
  const [submittedInquiries, setSubmittedInquiries] = useState<SubmittedInquiry[]>([]);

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
        <Navbar onOpenCommission={handleOpenGeneralCommission} />

        <main>
          <HeroSection
            featuredProjects={[
              PROJECTS[0],
              PROJECTS[4],
              PROJECTS[2],
              PROJECTS[3],
              PROJECTS[1],
              PROJECTS[5],
            ]}
            paused={Boolean(selectedProject) || commissionOpen}
            onSelectProject={(project) => setSelectedProjectId(project.id)}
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

          <FeaturedShowcase
            projects={[PROJECTS[0], PROJECTS[4], PROJECTS[2], PROJECTS[5]]}
            onInspectProject={(project) => setSelectedProjectId(project.id)}
            onInquireSimilar={handleCommissionSimilar}
          />

          <ArchitecturalDivider backgroundColor="#131317" />

          <PracticeSection onOpenCommission={handleOpenGeneralCommission} />

          <ArchitecturalDivider backgroundColor="#0B0B0D" />
        </main>

        <FooterSection
          submittedInquiries={submittedInquiries}
          onSubmitSuccess={handleCommissionSuccess}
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
