export const siteConfig = {
  title: 'THE WORLD OF SANDEEP — Sandeep Elangovan',
  description:
    'Beyond a Portfolio. A Personal Universe. Interactive 3D luxury architectural portfolio of Sandeep Elangovan.',
  author: 'Sandeep Elangovan',
  email: import.meta.env.VITE_CONTACT_EMAIL || 'sandeepelangovan75@gmail.com',
  githubUrl: import.meta.env.VITE_GITHUB_URL || 'https://github.com/sandeepelangovan',
  linkedinUrl: import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/in/sandeepelangovan',
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
  copyrightYear: new Date().getFullYear(),
} as const;
