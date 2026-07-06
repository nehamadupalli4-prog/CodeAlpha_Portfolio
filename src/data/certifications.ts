export interface Certification {
  id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  /** Drop the certificate image into src/assets/certificates and set the filename here */
  image?: string;
}

export const certifications: Certification[] = [
  {
    id: 'future-interns-fullstack',
    title: 'Full Stack Web Development Internship',
    organization: 'Future Interns',
    date: 'June 2026',
    description:
      'Successfully completed a one-month Full Stack Web Development internship involving real-world projects including Mini CRM and a Local Business Website.',
    image: 'future-interns.jpg',
  },
  {
    id: 'servicenow-welcome',
    title: 'Micro-Certification — Welcome to ServiceNow',
    organization: 'ServiceNow',
    date: 'February 2026',
    description:
      'Completed the ServiceNow introductory micro-certification covering platform fundamentals and core concepts.',
    image: 'servicenow-welcome.jpg',
  },
  {
    id: 'hackerrank-sql',
    title: 'SQL (Basic)',
    organization: 'HackerRank',
    date: 'June 2026',
    description:
      'Passed the HackerRank skill certification test for SQL fundamentals — querying, filtering, and working with relational data.',
    image: 'hackerrank-sql.jpg',
  },
  {
    id: 'hplife-ai-business',
    title: 'AI for Business Professionals',
    organization: 'HP LIFE',
    date: 'October 2025',
    description:
      'Learned AI fundamentals, prompt engineering, ethical AI practices, and practical AI applications for business.',
    image: 'hplife-ai-business.jpg',
  },
  {
    id: 'hplife-data-science',
    title: 'Data Science & Analytics',
    organization: 'HP LIFE',
    date: 'October 2025',
    description:
      'Completed training in data science concepts, analytics methodologies, and data-driven decision making.',
    image: 'hplife-data-science.jpg',
  },
  {
    id: 'hplife-presenting-data',
    title: 'Presenting Data',
    organization: 'HP LIFE',
    date: 'October 2025',
    description:
      'Learned effective data visualization techniques and presentation best practices using charts and spreadsheets.',
    image: 'hplife-presenting-data.jpg',
  },
  {
    id: 'scaler-java',
    title: 'Java Course — Mastering the Fundamentals',
    organization: 'Scaler Topics',
    date: 'September 2025',
    description:
      'Completed Java programming fundamentals, including object-oriented programming concepts and problem solving.',
    image: 'scaler-java.jpg',
  },
  {
    id: 'unstop-python-ultimate',
    title: 'Ultimate Python Guide',
    organization: 'Unstop',
    date: '—',
    description:
      'Completed a comprehensive Python programming course covering fundamentals and practical coding skills.',
    image: 'unstop-python-ultimate.jpg',
  },
  {
    id: 'unstop-python-ai',
    title: 'Intermediate Coding in Python with AI',
    organization: 'Unstop',
    date: '—',
    description:
      'Completed intermediate-level Python programming with AI-assisted development concepts.',
    image: 'unstop-python-ai.jpg',
  },
  {
    id: 'codenow-c',
    title: 'C Language Course',
    organization: 'CodeNow',
    date: '—',
    description:
      'Completed the C Programming Language course (Elite tier) covering fundamentals and problem-solving techniques.',
    image: 'codenow-c.jpg',
  },
  {
    id: 'simplilearn-c',
    title: 'C Programming Basics: Kick Start Your Programming Career',
    organization: 'Simplilearn SkillUp',
    date: 'October 2024',
    description:
      'Completed an introductory C programming course covering core syntax, logic building, and problem-solving fundamentals.',
    image: 'simplilearn-c.jpg',
  },
];
