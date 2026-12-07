import { assetConfig } from './assets';

export const personalConfig = {
  brandName: 'THE WORLD OF SANDEEP',
  estateName: "SANDEEP'S ESTATE",
  libraryHeader: 'HELIO-DRAKON',
  owner: 'Sandeep Elangovan',
  shortBrand: 'SANDEEP',
  tagline: 'Beyond a Portfolio. A Personal Universe.',
  subtitle: 'Full Stack Developer · Software Developer · Creative Developer',
  portraitImage: assetConfig.images.aboutPortrait,
  introduction:
    'I am Sandeep Elangovan—a Full Stack Developer, Software Developer, and Creative Developer building enduring digital architectures, interactive web experiences, and intelligent applications.',
  aboutMe: [
    'THE WORLD OF SANDEEP is built as an architectural space rather than a conventional scrolling document. Each wing of the estate houses a distinct dimension of my engineering work—from deployed creations in the courtyard and ongoing prototypes in the garage, to research books inside the HELIO-DRAKON Royal Library.',
    'My work centers on first-principles clarity, modular design systems, and purposeful human-centered engineering across modern web technologies and applied artificial intelligence.',
  ],
  educationSummary:
    'Computer Science & Software Engineering Foundations (Update institution & degree details in src/config/personal.ts and src/data/experience.ts).',
  personalInterests: [
    'Architectural 3D Web & Interactive Design',
    'Artificial Intelligence Systems & Adaptive Learning',
    'Mathematics & Algorithmic Problem Solving',
    'Creative Technology & Digital Product Craft',
  ],
  technicalJourney:
    'Progressed from core programming fundamentals in Python and JavaScript into typed React interfaces, Node.js REST APIs, Tailwind CSS design systems, interactive Three.js environments, and intelligent AI integrations.',
  careerGoals:
    'Seeking impactful Software Engineering and Full Stack Developer roles, internships, and select freelance collaborations where precision architecture meets memorable user experience.',
  personalPhilosophy:
    'Awaken the Mind. Transcend the Universe. Build systems that sharpen human thinking and elevate craft beyond ordinary limits.',
} as const;
