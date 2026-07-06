import { ExternalLink, FolderGit2 } from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';
import PlaceholderImage from '../components/PlaceholderImage';
import { resolveProjectImage } from '../utils/images';
import type { Project } from '../data/projects';
import './ProjectCard.css';

export default function ProjectCard({ project }: { project: Project }) {
  const image = resolveProjectImage(project.image);

  return (
    <article className="project-card glass cursor-hover">
      <div className="project-card__media">
        <PlaceholderImage src={image} alt={project.title} icon={FolderGit2} accent={project.accent} />
        <span className="project-card__category">{project.category}</span>
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.description}</p>

        <div className="project-card__tags">
          {project.tech.map((t) => (
            <span key={t} className="project-card__tag">
              {t}
            </span>
          ))}
        </div>

        <div className="project-card__actions">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
              <GithubIcon size={15} /> GitHub
            </a>
          )}
          {project.demoUrl ? (
            <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
              <ExternalLink size={15} /> Live Demo
            </a>
          ) : (
            <span className="project-card__demo-pending">Live demo coming soon</span>
          )}
        </div>
      </div>
    </article>
  );
}
