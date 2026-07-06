import { GraduationCap, MapPin, CalendarClock } from 'lucide-react';
import Reveal from '../components/Reveal';
import './Education.css';

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Academic background</span>
          <h2 className="section-title">
            <span className="gradient-text">Education</span>
          </h2>
        </Reveal>

        <Reveal delay={1} className="education__card glass">
          <span className="education__icon">
            <GraduationCap size={26} />
          </span>
          <div className="education__info">
            <h3 className="education__degree">Bachelor of Technology (B.Tech)</h3>
            <p className="education__school">
              <MapPin size={14} /> Ramachandra College of Engineering, Vatluru
            </p>
            <p className="education__status">
              <CalendarClock size={14} /> Currently in 3rd Year
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
