export type ProficiencyLevel = 'Proficient' | 'Familiar' | 'Learning';

export type SkillCategoryKey =
  | 'Programming Languages'
  | 'Frontend'
  | 'Backend'
  | 'Databases'
  | 'AI & Machine Learning Tools'
  | 'Development Tools'
  | 'Platforms & Deployment';

export interface SkillEntry {
  name: string;
  level: ProficiencyLevel;
}

export interface SkillCategoryBlock {
  category: SkillCategoryKey;
  skills: SkillEntry[];
}

/* Strictly confirmed skills only — never fabricate unconfirmed technologies */
export const technicalArsenal: SkillCategoryBlock[] = [
  {
    category: 'Programming Languages',
    skills: [
      { name: 'Python', level: 'Proficient' },
      { name: 'JavaScript', level: 'Proficient' },
      { name: 'TypeScript', level: 'Familiar' },
    ],
  },
  {
    category: 'Frontend',
    skills: [
      { name: 'HTML', level: 'Proficient' },
      { name: 'CSS', level: 'Proficient' },
      { name: 'React', level: 'Familiar' },
      { name: 'Tailwind CSS', level: 'Familiar' },
      { name: 'Three.js / React Three Fiber', level: 'Learning' },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', level: 'Familiar' },
      { name: 'REST APIs', level: 'Familiar' },
    ],
  },
  {
    category: 'Databases',
    skills: [], // Hidden automatically until confirmed databases are added
  },
  {
    category: 'AI & Machine Learning Tools',
    skills: [
      { name: 'AI Fundamentals', level: 'Familiar' },
      { name: 'AI Integrations', level: 'Familiar' },
      { name: 'Intelligent Application Development', level: 'Learning' },
    ],
  },
  {
    category: 'Development Tools',
    skills: [
      { name: 'Git', level: 'Proficient' },
      { name: 'GitHub', level: 'Proficient' },
      { name: 'VS Code', level: 'Proficient' },
    ],
  },
  {
    category: 'Platforms & Deployment',
    skills: [
      { name: 'Vite', level: 'Familiar' },
      { name: 'Vercel', level: 'Familiar' },
    ],
  },
];
