export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  tech: string[];
}

export const experience: Experience[] = [
  {
    role: 'Freelance Software Developer',
    company: 'Self-employed',
    location: 'Remote · Philippines',
    period: '2025 – Present',
    summary:
      'Independent software developer delivering full-stack web development work for clients over the past two years.',
    highlights: [
      'Delivered full-stack websites and web applications for independent clients.',
      'Handled projects end-to-end, from initial requirements through development to deployment.',
      'Worked directly with clients to scope, build, and iterate on their products.',
    ],
    tech: ['TypeScript', 'React', 'Node.js', 'Astro', 'Full-stack web'],
  },
  {
    role: 'Fullstack Software Developer — On-the-Job Training',
    company: 'BatStateU ACTION Center',
    location: 'Batangas City, Philippines',
    period: 'June 2025 – July 2025',
    summary:
      'Developed and optimized full-stack features for the ACIS BatStateU Guide disaster-information platform.',
    highlights: [
      'Built features visualizing GeoJSON-based calamity, disaster, and geographic data across Batangas.',
      'Optimized frontend and backend map-query performance for responsiveness and scalability.',
      'Served as the primary debugger, resolving critical issues and keeping the application stack stable.',
    ],
    tech: ['GeoJSON', 'Map-based UI', 'Full-stack web'],
  },
];
