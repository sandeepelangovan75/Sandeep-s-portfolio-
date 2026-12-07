export type ExperienceSectionKey =
  | 'Education'
  | 'Professional Experience'
  | 'Internships'
  | 'Hackathons'
  | 'Certifications'
  | 'Achievements'
  | 'Leadership and Activities';

export interface MilestoneItem {
  id: string;
  section: ExperienceSectionKey;
  title: string;
  organization: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
}

export const experienceSectionsOrder: ExperienceSectionKey[] = [
  'Education',
  'Professional Experience',
  'Internships',
  'Hackathons',
  'Certifications',
  'Achievements',
  'Leadership and Activities',
];

/* Authentic Experience & Achievement Gallery Data
 * Integrity Rule: Empty categories are automatically hidden in the gallery.
 * Add verified credentials to any section below to automatically display framed milestones & glass cabinets.
 */
export const experienceMilestones: MilestoneItem[] = [
  {
    id: 'edu-foundation',
    section: 'Education',
    title: 'Academic Program (Editable in src/data/experience.ts)',
    organization: 'Update Institution & Degree Name',
    period: 'In Progress / Update Dates',
    summary:
      'Placeholder record for formal academic degree, mathematical foundations, and computer science coursework.',
    highlights: [
      'Core focus: Programming languages, algorithms, software engineering, and AI fundamentals.',
      'Replace title, organization, and period with verified academic transcript details.',
    ],
  },
  {
    id: 'ach-world-of-sandeep',
    section: 'Achievements',
    title: 'Architected THE WORLD OF SANDEEP 3D Personal Universe',
    organization: 'Independent Engineering Build',
    period: '2026',
    summary:
      'Designed and built an interactive 3D architectural mansion portfolio combining React Three Fiber, GSAP camera choreography, modular asset replacement, and data-driven room exploration.',
    highlights: [
      'Unified courtyard vehicle showcase, dynamic Royal Library bookshelves, Achievement Gallery, and dual-computer Command Chamber.',
      'Engineered zero-404 asset hot-swapping for images and GLB models via public/assets/.',
    ],
  },
  {
    id: 'lead-helio-drakon',
    section: 'Leadership and Activities',
    title: 'Creator & Lead Architect — HELIO-DRAKON Initiative',
    organization: 'Personal Creative Technology Brand',
    period: 'Ongoing',
    summary:
      'Directing a multi-project software and AI initiative spanning adaptive learning (DASASURYA), structured multi-perspective reasoning (RAVANA 10), and mathematical programming education (AXIOMFORGE).',
    highlights: [
      'Defined long-term modular product standards and design systems across independent projects.',
    ],
  },
];
