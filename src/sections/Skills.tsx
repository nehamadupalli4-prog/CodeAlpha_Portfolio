import { Code2, LayoutPanelLeft, Database, Wrench, Sparkles, type LucideIcon } from 'lucide-react';
import Reveal from '../components/Reveal';
import { skillGroups } from '../data/skills';
import './Skills.css';

const ICONS: Record<string, LucideIcon> = {
  'code-2': Code2,
  'layout-panel-left': LayoutPanelLeft,
  database: Database,
  wrench: Wrench,
  sparkles: Sparkles,
};

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">What I work with</span>
          <h2 className="section-title">
            Skills &amp; <span className="gradient-text">Toolkit</span>
          </h2>
          <p className="section-sub">
            A blend of languages, frameworks, and tools I use to turn ideas into working
            products &mdash; and data into decisions.
          </p>
        </Reveal>

        <div className="skills__grid">
          {skillGroups.map((group, gi) => {
            const Icon = ICONS[group.icon] ?? Sparkles;
            return (
              <Reveal
                key={group.category}
                delay={((gi % 4) + 1) as 1 | 2 | 3 | 4}
                className="skills__card glass"
              >
                <div className="skills__card-head">
                  <span className="skills__icon">
                    <Icon size={20} />
                  </span>
                  <h3 className="skills__category">{group.category}</h3>
                </div>

                <ul className="skills__list">
                  {group.skills.map((skill) => (
                    <li key={skill.name} className="skills__item">
                      <div className="skills__item-top">
                        <span>{skill.name}</span>
                        <span className="skills__percent">{skill.level}%</span>
                      </div>
                      <div className="skills__bar-track">
                        <div
                          className="skills__bar-fill"
                          style={{ '--target-width': `${skill.level}%` } as React.CSSProperties}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
