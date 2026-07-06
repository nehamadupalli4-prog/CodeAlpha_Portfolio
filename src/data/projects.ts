export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  category: 'Web App' | 'AI' | 'Data' | 'Design';
  githubUrl?: string;
  demoUrl?: string;
  /** Drop a screenshot into src/assets/projects and set the filename here, e.g. 'calculator.png' */
  image?: string;
  accent: 'primary' | 'secondary' | 'accent';
}

// GitHub profile — swap in exact repo URLs per project whenever you have them.
const GITHUB_PROFILE = 'https://github.com/nehamadupalli4-prog';

export const projects: Project[] = [
  {
    id: 'codealpha-calculator',
    title: 'CodeAlpha Calculator',
    description:
      'Responsive calculator with full keyboard support and a modern, minimal interface built for speed and precision.',
    tech: ['React', 'TypeScript', 'CSS', 'Vite'],
    category: 'Web App',
    githubUrl: GITHUB_PROFILE,
    accent: 'primary',
    image: 'calculator.jpg',
  },
  {
    id: 'codealpha-gallery',
    title: 'CodeAlpha Image Gallery',
    description:
      'Responsive image gallery with a lightbox preview, smooth transitions, keyboard-driven navigation, and hover effects.',
    tech: ['React', 'TypeScript', 'CSS', 'Vite'],
    category: 'Web App',
    githubUrl: GITHUB_PROFILE,
    accent: 'accent',
    image: 'image-gallery.jpg',
  },
  {
    id: 'mini-crm',
    title: 'Mini CRM',
    description:
      'Client lead management system built during a Full Stack internship — authentication, lead pipelines, a dashboard, and notes.',
    tech: ['React', 'TypeScript', 'Node.js', 'SQL'],
    category: 'Web App',
    githubUrl: GITHUB_PROFILE,
    accent: 'secondary',
    image: 'mini-crm.jpg',
  },
  {
    id: 'local-business-website',
    title: 'Local Business Website',
    description:
      'A professional, fully responsive marketing website developed end-to-end for a local business client — the Royal Family Restaurant.',
    tech: ['React', 'TypeScript', 'CSS'],
    category: 'Web App',
    githubUrl: GITHUB_PROFILE,
    accent: 'primary',
    image: 'local-business-website.jpg',
  },
  {
    id: 'bookbuddy-ai',
    title: 'BookBuddy.AI',
    description:
      'AI-powered book summarizer and reading companion — upload any book and get chapter-by-chapter summaries in seconds.',
    tech: ['React', 'Python', 'AI/ML'],
    category: 'AI',
    githubUrl: GITHUB_PROFILE,
    accent: 'secondary',
    image: 'bookbuddy-ai.jpg',
  },
  {
    id: 'travelmate',
    title: 'TravelMate',
    description:
      'A unified travel booking platform for bikes, cabs, buses, trains, and flights — search and book any journey in one place.',
    tech: ['React', 'TypeScript', 'CSS'],
    category: 'Web App',
    githubUrl: GITHUB_PROFILE,
    accent: 'accent',
    image: 'travelmate.jpg',
  },
  {
    id: 'data-cleaning-automation',
    title: 'Data Cleaning & Reporting Automation',
    description:
      'End-to-end data cleaning and transformation pipeline feeding an automated reporting dashboard in Power BI.',
    tech: ['Python', 'SQL', 'Power BI'],
    category: 'Data',
    githubUrl: GITHUB_PROFILE,
    accent: 'primary',
    image: 'data-cleaning-automation.jpg',
  },
  {
    id: 'portfolio-website',
    title: 'Portfolio Website',
    description:
      'An earlier personal portfolio build showcasing education, highlights, and skills in a clean, card-based layout.',
    tech: ['React', 'TypeScript', 'CSS'],
    category: 'Web App',
    githubUrl: GITHUB_PROFILE,
    accent: 'secondary',
    image: 'portfolio-website.jpg',
  },
  {
    id: 'mathmind-ai',
    title: 'MathMind.AI',
    description:
      'AI-powered educational platform built at a hackathon to give students intelligent, step-by-step learning assistance.',
    tech: ['React', 'Python', 'AI/ML'],
    category: 'AI',
    githubUrl: GITHUB_PROFILE,
    accent: 'accent',
    image: 'mathmind-ai.jpg',
  },
];

export const projectCategories = ['All', 'Web App', 'AI', 'Data'] as const;
