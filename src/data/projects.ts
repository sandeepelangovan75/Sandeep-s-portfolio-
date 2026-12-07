import { assetConfig } from '../config/assets';

export type ProjectVehicleKind = 'car' | 'bike' | 'garage';

export type ProjectShelfCategory =
  | 'AI'
  | 'Web Development'
  | 'Applications'
  | 'Experiments';

export type ProjectCompletionStatus =
  | 'Completed & Deployed'
  | 'Active Development'
  | 'Architecture & Prototype';

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  overview: string;
  problemSolved: string;
  features: string[];
  technologies: string[];
  whatILearned: string;
  screenshot: string;
  screenshotAlt: string;
  githubUrl: string | null;
  liveUrl: string | null;
  status: ProjectCompletionStatus;
  vehicleKind: ProjectVehicleKind;
  vehicleModelKey?: string;
  vehicleAccentHex: string;
  shelfCategory: ProjectShelfCategory;
  bookSpineHex: string;
  year: string;
}

export const shelfCategories: ProjectShelfCategory[] = [
  'AI',
  'Web Development',
  'Applications',
  'Experiments',
];

/* Centralized Project Registry
 * Adding an entry here automatically generates:
 * 1) Its vehicle slot on SANDEEP'S ESTATE (Car, Bike, or Ongoing Garage)
 * 2) Its clickable 3D book on the corresponding HELIO-DRAKON Royal Library shelf
 */
export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'world-of-sandeep',
    slug: 'the-world-of-sandeep',
    title: 'THE WORLD OF SANDEEP',
    subtitle: 'Interactive 3D Architectural Portfolio Estate',
    overview:
      'A full 3D luxury architectural portfolio built with React, TypeScript, Three.js, React Three Fiber, and GSAP—transforming personal engineering identity into an explorable estate.',
    problemSolved:
      'Replaced static, interchangeable template resumes with a memorable spatial showcase uniting exterior vehicle bays, an editorial portrait gallery, a dynamic 3D library, an achievement hall, and a dual-computer command chamber.',
    features: [
      'Symmetrical 3D luxury mansion courtyard with animated fountain, statue, and vehicle showcase',
      'Dynamic HELIO-DRAKON Royal Library generating clickable 3D books and shelves directly from project data',
      'First-Floor Command Chamber featuring interactive identity, contact, and technical arsenal monitors',
      'Zero-404 centralized public/assets architecture enabling drop-in replacement of images and GLB models',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Three.js',
      'React Three Fiber',
      'GSAP',
      'Tailwind CSS',
    ],
    whatILearned:
      'Coordinating GSAP camera choreography with React Three Fiber rendering, procedural PBR materials, mobile GPU optimization, and clean separation between 3D spatial scenes and structured portfolio data.',
    screenshot: assetConfig.images.mansionExterior,
    screenshotAlt: "Exterior courtyard of Sandeep's Estate with central fountain, statue, and luxury vehicles",
    githubUrl: 'https://github.com/sandeepelangovan',
    liveUrl: '/',
    status: 'Completed & Deployed',
    vehicleKind: 'car',
    vehicleModelKey: 'car-01',
    vehicleAccentHex: '#781D2D',
    shelfCategory: 'Web Development',
    bookSpineHex: '#781D2D',
    year: '2026',
  },
  {
    id: 'dasasurya',
    slug: 'dasasurya',
    title: 'DASASURYA',
    subtitle: 'AI Adaptive Learning System',
    overview:
      'An adaptive educational intelligence platform designed to calibrate conceptual depth, explanations, and study pacing dynamically around each learner.',
    problemSolved:
      'Static educational content forces learners through rigid linear syllabi without diagnosing conceptual gaps or adapting explanations to individual mental models.',
    features: [
      'Dynamic concept mastery mapping across foundational and advanced topics',
      'AI-assisted contextual explanations tailored to specific learner misconceptions',
      'Active recall checkpoints integrated directly into study workflows',
      'Calm, distraction-free architectural reading interface',
    ],
    technologies: ['TypeScript', 'React', 'Tailwind CSS', 'Node.js', 'Python', 'REST APIs'],
    whatILearned:
      'Separating curriculum graph topology from AI explanation synthesis so learning milestones remain deterministic, inspectable, and grounded.',
    screenshot: assetConfig.projects.project01,
    screenshotAlt: 'DASASURYA geometric astrolabe concept artwork',
    githubUrl: 'https://github.com/sandeepelangovan',
    liveUrl: null,
    status: 'Active Development',
    vehicleKind: 'garage',
    vehicleAccentHex: '#C99A36',
    shelfCategory: 'AI',
    bookSpineHex: '#8E6B23',
    year: '2026',
  },
  {
    id: 'ravana-10',
    slug: 'ravana-10',
    title: 'RAVANA 10',
    subtitle: 'Multi-Perspective AI Problem-Solving Platform',
    overview:
      'A structured reasoning workspace that decomposes complex engineering and strategic questions across ten distinct analytical lenses before synthesizing grounded recommendations.',
    problemSolved:
      'Single-pass analysis often anchors prematurely on the first plausible answer, overlooking edge cases, trade-offs, and opposing technical constraints.',
    features: [
      'Ten-perspective analytical decomposition for complex decisions',
      'Side-by-side comparison of competing hypotheses and constraints',
      'Synthesis view surfacing consensus, trade-offs, and blind spots',
      'Exportable decision briefs for developers and researchers',
    ],
    technologies: ['TypeScript', 'React', 'Node.js', 'REST APIs', 'Tailwind CSS'],
    whatILearned:
      'Structuring multi-step analytical pipelines and presenting dense multi-angle reasoning cleanly without overwhelming the reader.',
    screenshot: assetConfig.projects.project02,
    screenshotAlt: 'RAVANA 10 ten-faceted optical polyhedron artwork',
    githubUrl: 'https://github.com/sandeepelangovan',
    liveUrl: null,
    status: 'Architecture & Prototype',
    vehicleKind: 'garage',
    vehicleAccentHex: '#3A3230',
    shelfCategory: 'AI',
    bookSpineHex: '#4E1822',
    year: '2026',
  },
  {
    id: 'axiomforge',
    slug: 'axiomforge',
    title: 'AXIOMFORGE',
    subtitle: 'Mathematics to Programming Mastery',
    overview:
      'An educational software platform bridging formal mathematical reasoning—logic, discrete structures, and invariants—directly into clean executable code.',
    problemSolved:
      'Learners frequently study mathematics and programming as unrelated subjects, missing how proofs, sets, and recurrence relations form the backbone of resilient software.',
    features: [
      'Dual-pane modules pairing mathematical notation with executable code',
      'Step-by-step walkthroughs of logic, discrete structures, and invariants',
      'Progressive exercises focused on algorithmic clarity over syntax rote',
      'Modular curriculum schema engineered for long-term expansion',
    ],
    technologies: ['TypeScript', 'Python', 'React', 'Tailwind CSS', 'HTML', 'CSS'],
    whatILearned:
      'Designing declarative educational schemas and translating abstract mathematical invariants into intuitive visual software demonstrations.',
    screenshot: assetConfig.projects.project03,
    screenshotAlt: 'AXIOMFORGE precision brass and steel polyhedra artwork',
    githubUrl: 'https://github.com/sandeepelangovan',
    liveUrl: null,
    status: 'Active Development',
    vehicleKind: 'garage',
    vehicleAccentHex: '#6E5528',
    shelfCategory: 'Applications',
    bookSpineHex: '#2C3A35',
    year: '2026',
  },
];

export function getCompletedCars(): PortfolioProject[] {
  return portfolioProjects.filter(
    (p) => p.status === 'Completed & Deployed' && p.vehicleKind === 'car',
  );
}

export function getCompletedBikes(): PortfolioProject[] {
  return portfolioProjects.filter(
    (p) => p.status === 'Completed & Deployed' && p.vehicleKind === 'bike',
  );
}

export function getOngoingProjects(): PortfolioProject[] {
  return portfolioProjects.filter(
    (p) => p.status !== 'Completed & Deployed' || p.vehicleKind === 'garage',
  );
}
