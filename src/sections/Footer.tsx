import { Mail, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import './Footer.css';

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#contact', label: 'Contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#home" className="footer__logo cursor-hover">
            Neha<span className="gradient-text">.</span>
          </a>
          <p className="footer__tagline">Data Analyst &amp; Full Stack Developer</p>
        </div>

        <nav className="footer__links">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="footer__link cursor-hover">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="footer__socials">
          <a href="https://github.com/nehamadupalli4-prog" target="_blank" rel="noreferrer" className="cursor-hover" aria-label="GitHub">
            <GithubIcon size={18} />
          </a>
          <a href="https://www.linkedin.com/in/neha-madupalli-b54851354/" target="_blank" rel="noreferrer" className="cursor-hover" aria-label="LinkedIn">
            <LinkedinIcon size={18} />
          </a>
          <a href="mailto:nehamadupalli@gmail.com" className="cursor-hover" aria-label="Email">
            <Mail size={18} />
          </a>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {year} Neha Madupalli. All rights reserved.</p>
        <p className="footer__credit">
          Designed &amp; developed by Neha Madupalli, with a little <Heart size={12} fill="currentColor" /> for detail.
        </p>
      </div>
    </footer>
  );
}
