import { Trophy, Heart, Quote } from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';
import Reveal from '../components/Reveal';
import './Extras.css';

const ACHIEVEMENTS = [
  'Completed 2 full-stack internships within a single year',
  'Built and shipped 8+ projects spanning web, AI, and data',
  'Earned 9 certifications across development, data, and AI',
  'Active hackathon participant building AI-driven solutions',
];

const INTERESTS = ['Data Storytelling', 'UI/UX Design', 'Artificial Intelligence', 'Open Source', 'Hackathons', 'Problem Solving'];

const TESTIMONIALS = [
  {
    quote: 'A dedicated intern who picks up new tools quickly and delivers clean, working code.',
    name: 'Internship Mentor',
    role: 'Future Interns',
  },
  {
    quote: 'Reliable, curious, and always ready to dig into the data behind the problem.',
    name: 'Project Lead',
    role: 'CodeAlpha',
  },
];

export default function Extras() {
  return (
    <section id="extras" className="section extras">
      <div className="container extras__grid">
        <Reveal className="extras__col">
          <span className="eyebrow">Consistency</span>
          <h2 className="extras__heading">
            GitHub <span className="gradient-text">Activity</span>
          </h2>
          <div className="extras__github glass">
            <img
              src="https://ghchart.rshah.org/6366F1/nehamadupalli4-prog"
              alt="Neha Madupalli's GitHub contribution graph"
              loading="lazy"
              className="extras__github-img"
            />
            <a
              href="https://github.com/nehamadupalli4-prog"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-sm cursor-hover"
            >
              <GithubIcon size={15} /> View GitHub Profile
            </a>
          </div>
        </Reveal>

        <Reveal delay={1} className="extras__col">
          <span className="eyebrow">Highlights</span>
          <h2 className="extras__heading">
            <span className="gradient-text">Achievements</span>
          </h2>
          <ul className="extras__achievements">
            {ACHIEVEMENTS.map((a) => (
              <li key={a} className="glass">
                <Trophy size={16} /> <span>{a}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="container extras__grid extras__grid--second">
        <Reveal delay={2} className="extras__col">
          <span className="eyebrow">Beyond the code</span>
          <h2 className="extras__heading">
            <span className="gradient-text">Interests</span>
          </h2>
          <div className="extras__interests">
            {INTERESTS.map((interest) => (
              <span key={interest} className="extras__interest-pill">
                <Heart size={13} /> {interest}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={3} className="extras__col">
          <span className="eyebrow">Kind words</span>
          <h2 className="extras__heading">
            <span className="gradient-text">Testimonials</span>
          </h2>
          <div className="extras__testimonials">
            {TESTIMONIALS.map((t) => (
              <blockquote key={t.name} className="extras__testimonial glass">
                <Quote size={18} className="extras__quote-icon" />
                <p>{t.quote}</p>
                <footer>
                  <strong>{t.name}</strong> · {t.role}
                </footer>
              </blockquote>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
