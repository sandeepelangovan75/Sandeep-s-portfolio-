import { personalConfig } from '../config/personal';
import { portfolioProjects } from './projects';
import { technicalArsenal } from './skills';

export const resumeData = {
  fullName: personalConfig.owner,
  brand: personalConfig.brandName,
  title: personalConfig.subtitle,
  summary: personalConfig.introduction,
  education: [
    {
      degree: 'Degree / Academic Program (Update in src/data/experience.ts)',
      institution: 'Institution Name — Editable Placeholder',
      period: 'Update Year',
      focus: 'Computer Science, Mathematics, Full Stack Development & AI Fundamentals',
    },
  ],
  skillGroups: technicalArsenal
    .filter((group) => group.skills.length > 0)
    .map((group) => ({
      label: group.category,
      items: group.skills.map((s) => `${s.name} (${s.level})`).join(', '),
    })),
  selectedProjects: portfolioProjects.map((project) => ({
    name: project.title,
    subtitle: `${project.subtitle} [${project.status}]`,
    stack: project.technologies.join(', '),
    summary: project.overview,
  })),
} as const;
