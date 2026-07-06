import { Briefcase, CheckCircle2 } from 'lucide-react';
import Reveal from '../components/Reveal';
import { experience } from '../data/experience';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Where I&apos;ve worked</span>
          <h2 className="section-title">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-sub">Hands-on internships where I turned learning into shipped work.</p>
        </Reveal>

        <div className="experience__timeline">
          {experience.map((item, i) => (
            <Reveal key={item.id} delay={((i % 4) + 1) as 1 | 2 | 3 | 4} className="experience__item">
              <span className="experience__marker">
                <Briefcase size={16} />
              </span>
              <div className="experience__card glass">
                <h3 className="experience__role">{item.role}</h3>
                <p className="experience__org gradient-text">{item.org}</p>
                <ul className="experience__points">
                  {item.points.map((point) => (
                    <li key={point}>
                      <CheckCircle2 size={15} /> {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
