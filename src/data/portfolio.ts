export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  stack: string[];
  previewVariant: 'printq' | 'social' | 'ecommerce';
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  index: string;
  role: string;
  organization: string;
  type: string;
  summary: string;
}

export interface CertificationItem {
  index: string;
  issuer: string;
  title: string;
}

export interface EducationItem {
  index: string;
  institution: string;
  credential: string;
  metric: string;
  year: string;
}

/**
 * Update these with your personal URLs when ready to publish.
 */
export const PORTFOLIO_LINKS = {
  email: 'nithinsaipachimatla@gmail.com',
  github: 'https://github.com/nithinsaigoudwork-pro',
  linkedin: 'https://www.linkedin.com/in/nithin-sai-goud/',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'printq',
    index: '01',
    title: 'PrintQ',
    subtitle: 'Full-Stack Print Job Management Platform',
    description:
      'An end-to-end print job orchestration platform designed to streamline document submission, print queue tracking, and order status updates between users and print operators.',
    highlights: [
      'Structured job intake & status lifecycle',
      'Real-time queue visibility & order tracking',
      'Clean operator and customer workflows',
    ],
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript'],
    previewVariant: 'printq',
  },
  {
    id: 'mern-social',
    index: '02',
    title: 'MERN Social Media Application',
    subtitle: 'Full-Stack Social Networking Platform',
    description:
      'A full-stack social web application built on the MERN stack supporting user profiles, interactive posts, feeds, and responsive client-server state synchronization.',
    highlights: [
      'RESTful API architecture with Express & MongoDB',
      'Dynamic feed, post creation & profile views',
      'Responsive component-driven React interface',
    ],
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'CSS'],
    previewVariant: 'social',
  },
  {
    id: 'ecommerce-demo',
    index: '03',
    title: 'Full-Stack E-commerce Demo',
    subtitle: 'Modern Storefront & Cart Architecture',
    description:
      'A full-stack e-commerce web application featuring product catalog browsing, cart state management, and backend order handling with clean editorial presentation.',
    highlights: [
      'Product filtering, detail views & cart flow',
      'Backend API integration for catalog & orders',
      'Mobile-first responsive storefront layout',
    ],
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'HTML', 'CSS'],
    previewVariant: 'ecommerce',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend',
    items: [
      'React',
      'TypeScript',
      'JavaScript (ES6)',
      'Vite',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
      'Responsive Web Design',
    ],
  },
  {
    category: 'Backend',
    items: [
      'Java 21',
      'Spring Boot 3',
      'REST APIs',
      'Spring Security (JWT, role-based access)',
      'Spring WebSocket (STOMP)',
      'Spring WebFlux',
      'Python FastAPI (microservices)',
    ],
  },
  {
    category: 'Databases and Storage',
    items: [
      'PostgreSQL',
      'Redis',
      'Flyway (database migrations)',
      'Supabase Storage (S3-compatible file storage)',
    ],
  },
  {
    category: 'DevOps and Tools',
    items: [
      'Git and GitHub',
      'Docker',
      'Vercel',
      'Render',
      'Supabase',
      'Maven',
      'Vitest (frontend testing)',
      'JUnit (backend testing)',
    ],
  },
  {
    category: 'Core Concepts',
    items: [
      'JWT authentication and authorization',
      'Role-based access control',
      'REST API design',
      'CORS and environment-based configuration',
      'Secure file uploads',
      'QR code integration',
      'Real-time updates',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    index: '01',
    role: 'Intern',
    organization: 'Yuva Intern',
    type: 'Internship',
    summary:
      'Gained hands-on industry exposure applying web development fundamentals, collaborative workflows, and practical problem-solving to real-world deliverables.',
  },
  {
    index: '02',
    role: 'Intern / Trainee',
    organization: 'Arithmatrix Technologies',
    type: 'Technical Experience',
    summary:
      'Worked on structured software engineering tasks, strengthening full-stack development practices, debugging discipline, and production code quality.',
  },
  {
    index: '03',
    role: 'Participant',
    organization: 'Smart India Hackathon',
    type: 'National Hackathon',
    summary:
      'Collaborated in a team environment to ideate, architect, and prototype a practical technology solution under tight hackathon time constraints.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    index: '01',
    issuer: 'IBM SkillsBuild',
    title: 'Web Development Basics',
  },
  {
    index: '02',
    issuer: 'Great Stack',
    title: 'Full Stack E-commerce Project',
  },
  {
    index: '03',
    issuer: 'freeCodeCamp',
    title: 'Responsive Web Design',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    index: '01',
    institution: 'Oriental University',
    credential: 'B.Tech in Computer Science & Engineering',
    metric: 'Expected Graduation',
    year: '2028',
  },
  {
    index: '02',
    institution: 'Alphores Junior College',
    credential: 'Intermediate Education',
    metric: '756 marks',
    year: '2024',
  },
  {
    index: '03',
    institution: 'Presidency High School',
    credential: 'Secondary School Education',
    metric: '9.0 GPA',
    year: '2022',
  },
];
