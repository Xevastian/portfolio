export interface Achievement {
  placement: string;
  title: string;
  organization?: string;
  year: string;
  description: string;
}

export const achievements: Achievement[] = [
  {
    placement: 'Champion',
    title: 'DATABIZ 2024 Programming Competition',
    year: '2024',
    description:
      'Secured 1st place as part of Team VVCO, representing the College of Informatics and Computing Sciences of Batangas State University, solving algorithmic challenges under strict time constraints.',
  },
  {
    placement: 'Champion',
    title: 'InnoVision 2023 — Infomercial',
    year: '2023',
    description:
      'Won 1st place university-wide with SpotMap, a C++ campus-navigation system, as one of three developers on design, development, and technical presentation.',
  },
  {
    placement: '1st Runner Up',
    title: 'UPLB COSS Code Wars 2026',
    year: '2026',
    description:
      'Earned 2nd place through multiple rounds of increasing difficulty under strict time limits and a unique scoring system.',
  },
  {
    placement: '1st Runner Up',
    title: 'CodeChum National Programming Challenge 2025',
    year: '2025',
    description:
      'Represented Batangas State University among teams from 64 universities nationwide; 1st Runner Up in the Group Stage Finals.',
  },
  {
    placement: 'Finalist',
    title: 'Algolympics 2026: Dispatch',
    organization: 'ACM UP Diliman Student Chapter',
    year: '2026',
    description:
      'Competed in one of the Philippines’ premier intercollegiate programming competitions, solving advanced algorithmic problems.',
  },
  {
    placement: '2nd Runner Up',
    title: 'Technofusion 2026 Programming Challenge',
    year: '2026',
    description:
      'Placed 3rd among 23 participants from the College of Informatics and Computing Sciences.',
  },
  {
    placement: 'Rank 29',
    title: 'V1T CTF 2025',
    year: '2025',
    description: 'Ranked 29th in a competitive capture-the-flag security competition.',
  },
];
