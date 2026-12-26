export interface SkillGroup {
  title: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Languages',
    items: ['Python', 'C++', 'TypeScript / JavaScript', 'C#', 'SQL'],
  },
  {
    title: 'Frameworks & tools',
    items: ['MERN stack', 'MySQL', 'Kivy', 'Arduino', 'Pygame', 'GeoJSON'],
  },
  {
    title: 'Focus areas',
    items: [
      'Full-stack development',
      'Competitive programming',
      'Systems debugging',
      'Reverse engineering',
      'Multi-objective optimization',
    ],
  },
];

export interface Certification {
  name: string;
  issuer: string;
  date: string;
}

export const certifications: Certification[] = [
  {
    name: 'AWS Academy Machine Learning Foundations',
    issuer: 'AWS Academy',
    date: 'December 2025',
  },
  {
    name: 'CCNAv7: Introduction to Networks',
    issuer: 'Cisco Networking Academy',
    date: 'January 2024',
  },
];

export const interests = [
  'Competitive programming',
  'Capture the flag',
  'Reverse engineering',
  'Hiking',
];
