import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import Reveal from '../components/Reveal';
import ProjectCard from './ProjectCard';
import { projects, projectCategories } from '../data/projects';
import './Projects.css';

export default function Projects() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof projectCategories)[number]>('All');

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesCategory = category === 'All' || p.category === category;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">My work</span>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-sub">
            A mix of web apps, AI experiments, and data projects built through internships,
            hackathons, and self-driven learning.
          </p>
        </Reveal>

        <Reveal className="projects__controls" delay={1}>
          <div className="projects__search">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search projects or tech..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search projects"
            />
          </div>

          <div className="projects__filters">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`projects__filter-btn cursor-hover ${category === cat ? 'projects__filter-btn--active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {filtered.length > 0 ? (
          <div className="projects__grid">
            {filtered.map((project, i) => (
              <Reveal key={project.id} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="projects__empty">No projects match &ldquo;{query}&rdquo;. Try another search.</p>
        )}
      </div>
    </section>
  );
}
