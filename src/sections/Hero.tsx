import { ArrowDown, Download, Mail, FolderGit2 } from 'lucide-react';
import ParticleBackground from '../components/ParticleBackground';
import { useTypingEffect } from '../hooks/useTypingEffect';
import { useResumeModal } from '../context/ResumeModalContext';
import profilePhoto from '../assets/profile/neha.jpg';
import './Hero.css';

const ROLES = ['Data Analyst', 'Full Stack Developer', 'React Developer', 'UI/UX Enthusiast'];

export default function Hero() {
  const typed = useTypingEffect(ROLES, 85, 1500);
  const { downloadAndPreview } = useResumeModal();

  return (
    <section id="home" className="hero">
      <ParticleBackground />
      <div className="hero__blob hero__blob--1" aria-hidden="true" />
      <div className="hero__blob hero__blob--2" aria-hidden="true" />

      <div className="hero__float hero__float--1" aria-hidden="true">{'{ }'}</div>
      <div className="hero__float hero__float--2" aria-hidden="true">SELECT *</div>
      <div className="hero__float hero__float--3" aria-hidden="true">&lt;/&gt;</div>
      <div className="hero__float hero__float--4" aria-hidden="true">df.plot()</div>

      <div className="container hero__inner">
        <div className="hero__text">
          <p className="hero__greeting reveal in-view">
            <span className="hero__dot" /> Hello, I&apos;m
          </p>

          <h1 className="hero__name reveal in-view reveal-delay-1">
            Neha <span className="gradient-text">Madupalli</span>
          </h1>

          <div className="hero__role reveal in-view reveal-delay-2">
            <span className="hero__role-prefix">$</span>
            <span className="hero__role-text">{typed}</span>
            <span className="hero__cursor" />
          </div>

          <p className="hero__summary reveal in-view reveal-delay-3">
            I am a passionate Data Analyst and Full Stack Developer with a strong interest in
            building modern, responsive, and user-friendly applications. I enjoy solving real-world
            problems through technology and continuously improving my skills in web development,
            data analysis, and software engineering. I love learning new technologies, working on
            innovative projects, and transforming ideas into impactful digital solutions.
          </p>

          <div className="hero__actions reveal in-view reveal-delay-4">
            <a href="#projects" className="btn btn-primary cursor-hover">
              <FolderGit2 size={17} /> View Projects
            </a>
            <button type="button" className="btn btn-ghost cursor-hover" onClick={downloadAndPreview}>
              <Download size={17} /> Download Resume
            </button>
            <a href="#contact" className="btn btn-ghost cursor-hover">
              <Mail size={17} /> Contact Me
            </a>
          </div>
        </div>

        <div className="hero__photo-wrap reveal in-view reveal-delay-2">
          <div className="hero__photo-ring" aria-hidden="true" />
          <div className="hero__photo-frame glass">
            <img src={profilePhoto} alt="Neha Madupalli" className="hero__photo" />
          </div>
          <span className="hero__photo-badge glass">
            <span className="hero__photo-dot" /> Open to work
          </span>
        </div>
      </div>

      <a href="#about" className="hero__scroll cursor-hover" aria-label="Scroll to About section">
        <ArrowDown size={18} />
      </a>
    </section>
  );
}
