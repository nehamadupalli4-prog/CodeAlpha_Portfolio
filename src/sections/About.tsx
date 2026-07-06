import { GraduationCap, Sparkles } from 'lucide-react';
import Reveal from '../components/Reveal';
import { useCounter } from '../hooks/useCounter';
import { projects } from '../data/projects';
import { certifications } from '../data/certifications';
import './About.css';

const STATS = [
  { label: 'Projects Built', value: projects.length },
  { label: 'Certifications', value: certifications.length },
  { label: 'Internships', value: 2 },
  { label: 'Years Learning', value: 3 },
];

function Counter({ value, label }: { value: number; label: string }) {
  const { ref, value: current } = useCounter(value);
  return (
    <div className="about__stat glass" ref={ref}>
      <span className="about__stat-value gradient-text">{current}+</span>
      <span className="about__stat-label">{label}</span>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about__grid">
          <Reveal className="about__text">
            <span className="eyebrow">Get to know me</span>
            <h2 className="section-title">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="about__paragraph">
              I am currently pursuing my Bachelor of Technology (B.Tech) in my third year at{' '}
              <strong>Ramachandra College of Engineering, Vatluru</strong>. My interests include
              Full Stack Development, Data Analytics, Artificial Intelligence, and UI/UX Design.
            </p>
            <p className="about__paragraph">
              I enjoy developing modern web applications using React and TypeScript while also
              working with Python and SQL for data-driven solutions. I believe in continuous
              learning and enjoy participating in internships, hackathons, and real-world
              projects that strengthen my technical and problem-solving abilities.
            </p>

            <div className="about__badges">
              <span className="about__badge">
                <GraduationCap size={16} /> B.Tech, 3rd Year
              </span>
              <span className="about__badge">
                <Sparkles size={16} /> Data + Full Stack
              </span>
            </div>
          </Reveal>

          <Reveal delay={2} className="about__stats">
            {STATS.map((s) => (
              <Counter key={s.label} value={s.value} label={s.label} />
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
