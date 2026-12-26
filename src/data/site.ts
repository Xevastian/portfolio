/**
 * Single source of truth for personal identity, links and education.
 * Edit here and every section updates — no content is hard-coded in
 * the templates.
 */

export interface SocialLink {
  id: 'github' | 'linkedin' | 'leetcode';
  label: string;
  href: string;
}

export const site = {
  name: 'Vex Ivan Sumang',
  shortName: 'Vex',
  role: 'Full-Stack Developer',
  headline:
    'I build reliable software that solves real problems — from disaster-response platforms and AutoML research to embedded systems.',
  location: 'Tanauan City, Batangas, Philippines',
  email: 'sumangvex@gmail.com',
  phone: '+63 994 812 0276',
  // Served relative to `base`; see astro.config.mjs.
  resumePath: 'resume.pdf',
} as const;

export const socials: SocialLink[] = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/Xevastian' },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/vex-ivan-sumang-a73778332/',
  },
  { id: 'leetcode', label: 'LeetCode', href: 'https://leetcode.com/u/NotVex/' },
];

export const education = {
  school: 'Batangas State University',
  degree: 'Bachelor of Science in Computer Science',
  graduation: 'July 2026',
  honors: [
    'Cum Laude — July 2026 graduate',
    "Dean's Lister — AY 2022–2023, 2023–2024, 2024–2025, 2025–2026",
    'Member, 400BadRequest — formerly the #1-ranked CTF team in the Philippines on CTFtime',
  ],
} as const;

export const nav = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#contact', label: 'Contact' },
] as const;
