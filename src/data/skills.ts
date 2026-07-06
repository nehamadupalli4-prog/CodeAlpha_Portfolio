export interface SkillGroup {
  category: string;
  icon: string;
  skills: { name: string; level: number }[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Programming Languages',
    icon: 'code-2',
    skills: [
      { name: 'C', level: 75 },
      { name: 'Java', level: 78 },
      { name: 'Python', level: 88 },
      { name: 'JavaScript', level: 85 },
      { name: 'TypeScript', level: 82 },
    ],
  },
  {
    category: 'Frontend',
    icon: 'layout-panel-left',
    skills: [
      { name: 'HTML5', level: 92 },
      { name: 'CSS3', level: 90 },
      { name: 'React', level: 87 },
      { name: 'Vite', level: 85 },
    ],
  },
  {
    category: 'Database',
    icon: 'database',
    skills: [{ name: 'SQL', level: 84 }],
  },
  {
    category: 'Tools',
    icon: 'wrench',
    skills: [
      { name: 'Git', level: 86 },
      { name: 'GitHub', level: 88 },
      { name: 'VS Code', level: 92 },
      { name: 'Figma', level: 78 },
      { name: 'Power BI', level: 80 },
      { name: 'Postman', level: 82 },
    ],
  },
  {
    category: 'Soft Skills',
    icon: 'sparkles',
    skills: [
      { name: 'Problem Solving', level: 90 },
      { name: 'Teamwork', level: 88 },
      { name: 'Communication', level: 86 },
      { name: 'Quick Learning', level: 92 },
      { name: 'Time Management', level: 85 },
    ],
  },
];
