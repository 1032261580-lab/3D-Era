import type {
  ArchitecturalProject,
  InteriorSpaceGroup,
  ProjectCategory,
} from '../data/projects';

export type AreaUnit = 'sqm' | 'sqft';

export interface InquiryFormInput {
  name: string;
  email: string;
  typology: string;
  areaScale: string;
  brief: string;
}

export interface InquiryValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof InquiryFormInput, string>>;
}

export const PORTFOLIO_CATEGORIES: Array<'All' | Exclude<ProjectCategory, 'Interior'>> = [
  'All',
  'Residential',
  'Commercial',
  'Hospitality',
  'Mixed-Use',
];

export const INQUIRY_TYPOLOGIES: string[] = [
  'Residential',
  'Commercial',
  'Hospitality',
  'Mixed-Use',
  'Interior Architecture',
];

export const INTERIOR_SPACE_GROUPS: Array<'All Spaces' | InteriorSpaceGroup> = [
  'All Spaces',
  'Lounge & Banquet',
  'Wellness & Fitness',
  'Study & Youth',
];

export function filterProjects(
  projects: ArchitecturalProject[],
  category: 'All' | ProjectCategory,
  searchQuery: string,
): ArchitecturalProject[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory = category === 'All' || project.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      project.title,
      project.subtitle,
      project.location,
      project.category,
      project.scopeDelivered,
      project.structuralSystem,
      ...project.materials,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function filterInteriorProjects(
  projects: ArchitecturalProject[],
  group: 'All Spaces' | InteriorSpaceGroup,
): ArchitecturalProject[] {
  if (group === 'All Spaces') {
    return projects;
  }
  return projects.filter((project) => project.interiorGroup === group);
}

export function cycleProjectIndex(
  currentIndex: number,
  total: number,
  direction: 'next' | 'prev',
): number {
  if (total <= 0) {
    return -1;
  }
  const safeIndex = ((currentIndex % total) + total) % total;
  return direction === 'next' ? (safeIndex + 1) % total : (safeIndex - 1 + total) % total;
}

export function formatArea(areaSqm: number, unit: AreaUnit): string {
  const clamped = Math.max(0, Math.round(areaSqm));
  if (unit === 'sqft') {
    const sqft = Math.round(clamped * 10.7639);
    return `${sqft.toLocaleString('en-US')} sq ft`;
  }
  return `${clamped.toLocaleString('en-US')} m²`;
}

export function validateInquiryForm(input: InquiryFormInput): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryFormInput, string>> = {};

  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedTypology = input.typology.trim();
  const trimmedBrief = input.brief.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name or studio name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please provide a valid email address.';
  }

  if (!trimmedTypology) {
    errors.typology = 'Please select a project typology.';
  }

  if (trimmedBrief.length < 15) {
    errors.brief = 'Please share a brief project outline (at least 15 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
