export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  title: string;
  /** Short one-line summary shown under the title. */
  tagline: string;
  /** Context label instead of a fabricated date where none is verified. */
  context: string;
  /** My role / contribution, phrased as the specific work I did. */
  role: string;
  problem: string;
  solution: string;
  contribution: string;
  outcome: string;
  tech: string[];
  links: ProjectLink[];
  /** Featured projects render large; the rest render in a compact grid. */
  featured: boolean;
  /** Whether the source code is publicly available to back the claims. */
  sourcePublic: boolean;
  /** Path relative to the site base (public/). */
  image: string;
  /** Alt text; '' for decorative abstract covers. */
  imageAlt: string;
}

export const projects: Project[] = [
  {
    slug: 'meta-learning-nsga',
    title: 'Meta-Learning-NSGA',
    tagline:
      'Resource-aware AutoML that trades predictive accuracy against computational cost.',
    context: 'Undergraduate thesis',
    role: 'Co-author & developer',
    problem:
      'Standard AutoML produces models that are accurate but often too heavy to deploy on resource-constrained devices; finding a configuration that balances accuracy against cost is a slow, manual search.',
    solution:
      'A hybrid framework that couples the NSGA-II multi-objective genetic algorithm with meta-learning to guide the search, producing a Pareto front of accurate yet lightweight model configurations for tabular data.',
    contribution:
      'Co-developed the evolution loop and meta-learning guidance, implemented as a modular Python package (evolution, model training, meta-learner) with my two thesis co-authors.',
    outcome:
      'The framework surfaces the optimal accuracy-vs-cost trade-off (a Pareto front) — the core result of my BSCS thesis.',
    tech: ['Python', 'NSGA-II', 'Meta-learning', 'scikit-learn', 'NumPy', 'SciPy'],
    links: [{ label: 'GitHub', href: 'https://github.com/Xevastian/Meta-Learning-NSGA' }],
    featured: true,
    sourcePublic: true,
    image: 'images/projects/meta-learning-nsga.svg',
    imageAlt: '',
  },
  {
    slug: 'sparkmap',
    title: 'SparkMap',
    tagline:
      'An electricity-consumption monitoring prototype for the BatStateU campus.',
    context: 'CS121 — Advanced Computer Programming',
    role: 'Team contributor',
    problem:
      'University buildings lack visibility into their electricity consumption, making waste hard to detect and address.',
    solution:
      'A prototype that reads current draw through an Arduino and streams it over serial to a Kivy desktop application, which visualizes consumption with Matplotlib and persists readings to MySQL.',
    contribution:
      'Contributed to the desktop application, serial data pipeline, and database layer as part of the project team.',
    outcome:
      'A working electricity-consumption map prototype for the campus, aligned with SDG 12 (sustainable consumption).',
    tech: ['Python', 'Kivy', 'Arduino (C++)', 'PySerial', 'Matplotlib', 'MySQL'],
    links: [{ label: 'GitHub', href: 'https://github.com/Xevastian/SparkMap' }],
    featured: true,
    sourcePublic: true,
    image: 'images/projects/sparkmap.svg',
    imageAlt: '',
  },
  {
    slug: 'jumping-dino',
    title: 'Jumping Dino',
    tagline: 'A skill-based local 1v1 PvP game built in Python with pygame.',
    context: 'Personal project',
    role: 'Sole developer',
    problem:
      'Wanted a fast, skill-based local multiplayer game to sharpen Python and real-time programming fundamentals.',
    solution:
      'A pygame-based 1v1 PvP game with modular object-oriented architecture, rebindable controls, and persistent save files.',
    contribution:
      'Designed and built the full game — gameplay loop, player and skill systems, collision detection, and settings.',
    outcome:
      'A playable, competitive local PvP game with clean separation of concerns across ~10 focused modules.',
    tech: ['Python', 'Pygame'],
    links: [{ label: 'GitHub', href: 'https://github.com/Xevastian/Jumping-Dino' }],
    featured: true,
    sourcePublic: true,
    image: 'images/projects/jumping-dino.webp',
    imageAlt: 'Screenshot of the Jumping Dino gameplay screen',
  },
  {
    slug: 'guide',
    title: 'ACIS BatStateU Guide',
    tagline: 'A disaster-information platform with GeoJSON maps of Batangas.',
    context: 'OJT · BatStateU ACTION Center',
    role: 'Fullstack Software Developer',
    problem:
      'Communities need reliable, location-aware disaster information across Batangas during calamities.',
    solution:
      'A full-stack web platform that renders GeoJSON-based calamity and geographic data on interactive maps.',
    contribution:
      'Built full-stack features, optimized map-based data queries for responsiveness, and served as the primary debugger keeping the stack stable.',
    outcome:
      'Improved responsiveness and scalability of map queries and maintained stability across the application.',
    tech: ['GeoJSON', 'Map-based UI', 'Full-stack web'],
    links: [],
    featured: false,
    sourcePublic: false,
    image: 'images/projects/guide.webp',
    imageAlt: 'Screenshot of the ACIS BatStateU Guide disaster-information platform',
  },
  {
    slug: 'detechs',
    title: 'DeTechs',
    tagline: 'A disaster-detection system spanning embedded hardware to a desktop UI.',
    context: 'Academic project · Mar–May 2024',
    role: 'Project Manager · Hardware & Backend Developer',
    problem:
      'Early detection of disasters can save response time; a system that senses hazards and relays them reliably is essential.',
    solution:
      'A disaster-detection system combining an Arduino sensor layer, C++ communication modules, and a C# desktop UI.',
    contribution:
      'Managed the project and developed the hardware and backend components of the full system stack.',
    outcome: 'Delivered an integrated detection system spanning hardware, communication, and a user interface.',
    tech: ['C#', 'C++', 'Arduino'],
    links: [],
    featured: false,
    sourcePublic: false,
    image: 'images/projects/detechs.webp',
    imageAlt: 'Screenshot of the DeTechs disaster-detection system',
  },
  {
    slug: 'medico',
    title: 'MediCo',
    tagline: 'A MERN learning platform for medical students with spaced repetition.',
    context: 'Academic project · Sep–Dec 2024',
    role: 'Backend Developer',
    problem:
      'Medical students need a personalized, organized way to learn and retain large volumes of material.',
    solution:
      'A MERN-stack platform with personalized study spaces, spaced-repetition flashcards, class management, and social collaboration.',
    contribution: 'Built backend features for the MERN stack platform.',
    outcome: 'Delivered a working educational platform with spaced-repetition support for medical students.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    links: [],
    featured: false,
    sourcePublic: false,
    image: 'images/projects/medico.webp',
    imageAlt: 'Screenshot of the MediCo medical learning platform',
  },
  {
    slug: 'tapsitlog',
    title: 'TapSitLog',
    tagline: 'A QR-based restaurant ordering system for contactless service.',
    context: 'Academic project · Mar–May 2025',
    role: 'Project Manager · Full-Stack Developer',
    problem:
      'Restaurants lose time and make errors with paper or verbal ordering, especially at peak hours.',
    solution:
      'A QR-code restaurant ordering system enabling real-time digital ordering and contactless service.',
    contribution:
      'Managed the project and built full-stack features to reduce order errors and speed up service.',
    outcome: 'A system that reduces order errors and improves service efficiency for restaurants.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'QR codes'],
    links: [{ label: 'Repository (README)', href: 'https://github.com/Xevastian/TapSitLog' }],
    featured: false,
    sourcePublic: false,
    image: 'images/projects/tapsitlog.webp',
    imageAlt: 'Screenshot of the TapSitLog QR-ordering system',
  },
  {
    slug: 'spotmap',
    title: 'SpotMap',
    tagline: 'A C++ campus-navigation system that won the InnoVision 2023 infomercial.',
    context: 'Academic project · Oct–Dec 2022',
    role: 'Backend-focused full-stack developer',
    problem: 'Navigating a large university campus is difficult for new students and visitors.',
    solution: 'A C++-based campus navigation system that helps users find their way around campus.',
    contribution:
      'One of three developers — contributed backend-focused full-stack development, plus design and technical presentation for the competition.',
    outcome: 'Won 1st Place in the university-wide InnoVision 2023 Infomercial competition.',
    tech: ['C++'],
    links: [],
    featured: false,
    sourcePublic: false,
    image: 'images/projects/spotmap.svg',
    imageAlt: '',
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);
