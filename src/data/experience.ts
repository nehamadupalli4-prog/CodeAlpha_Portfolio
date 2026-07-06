export interface ExperienceItem {
  id: string;
  role: string;
  org: string;
  points: string[];
}

export const experience: ExperienceItem[] = [
  {
    id: 'future-interns',
    role: 'Full Stack Development Intern',
    org: 'Future Interns',
    points: ['Mini CRM', 'Local Business Website', 'Real-world Full Stack Projects'],
  },
  {
    id: 'codealpha',
    role: 'Frontend Development Intern',
    org: 'CodeAlpha',
    points: ['Calculator', 'Image Gallery', 'Portfolio', 'Music Player'],
  },
];
