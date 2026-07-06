import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Award, Calendar, Eye, X, Building2 } from 'lucide-react';
import Reveal from '../components/Reveal';
import PlaceholderImage from '../components/PlaceholderImage';
import { certifications, type Certification } from '../data/certifications';
import { resolveCertificateImage } from '../utils/images';
import './Certifications.css';

function TiltCard({ cert, onView }: { cert: Certification; onView: (c: Certification) => void }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const image = resolveCertificateImage(cert.image);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / rect.height) * -8;
    const rotateY = ((x - rect.width / 2) / rect.width) * 8;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  };

  const resetTilt = () => {
    const card = cardRef.current;
    if (card) card.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateY(0)';
  };

  return (
    <div
      ref={cardRef}
      className="cert-card glass cursor-hover"
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
    >
      <div className="cert-card__media">
        <PlaceholderImage src={image} alt={cert.title} icon={Award} />
      </div>
      <div className="cert-card__body">
        <p className="cert-card__org">
          <Building2 size={13} /> {cert.organization}
        </p>
        <h3 className="cert-card__title">{cert.title}</h3>
        <p className="cert-card__date">
          <Calendar size={13} /> {cert.date}
        </p>
        <p className="cert-card__desc">{cert.description}</p>
        <button type="button" className="btn btn-ghost btn-sm cert-card__view" onClick={() => onView(cert)}>
          <Eye size={15} /> View Certificate
        </button>
      </div>
    </div>
  );
}

export default function Certifications() {
  const [active, setActive] = useState<Certification | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const activeImage = active ? resolveCertificateImage(active.image) : undefined;

  return (
    <section id="certifications" className="section certifications">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Verified learning</span>
          <h2 className="section-title">
            <span className="gradient-text">Certifications</span>
          </h2>
          <p className="section-sub">
            Courses and internships that have shaped how I build, analyze, and problem-solve.
          </p>
        </Reveal>

        <div className="cert-grid">
          {certifications.map((cert, i) => (
            <Reveal key={cert.id} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
              <TiltCard cert={cert} onView={setActive} />
            </Reveal>
          ))}
        </div>
      </div>

      {active && (
        <div className="cert-modal" onClick={() => setActive(null)}>
          <div className="cert-modal__panel glass" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="cert-modal__close cursor-hover" onClick={() => setActive(null)} aria-label="Close">
              <X size={18} />
            </button>
            <div className="cert-modal__media">
              <PlaceholderImage src={activeImage} alt={active.title} icon={Award} />
            </div>
            <div className="cert-modal__body">
              <p className="cert-card__org">
                <Building2 size={13} /> {active.organization}
              </p>
              <h3 className="cert-modal__title">{active.title}</h3>
              <p className="cert-card__date">
                <Calendar size={13} /> {active.date}
              </p>
              <p className="cert-modal__desc">{active.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
