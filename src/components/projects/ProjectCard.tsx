import React from 'react';
import { Link } from 'react-router-dom';
import type { ProjectItem } from '../../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const allTechs = project.technologies.flatMap((t) => t.items);
  const displayTechs = allTechs.slice(0, project.featured ? 8 : 6);
  const paragraphs =
    project.editorialParagraphs && project.editorialParagraphs.length > 0
      ? project.editorialParagraphs
      : [project.shortDescription];

  return (
    <article className="py-8 sm:py-9 first:pt-7">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-[19px] sm:text-[21px] font-sans font-bold tracking-tight text-[#303632]">
          <Link
            to={`/projects/${project.slug}`}
            className="hover:text-[#263B32] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#263B32] rounded-sm"
          >
            {project.title}
          </Link>
        </h3>

        <span className="text-[14px] font-sans text-[#737A75]">
          {project.statusBadge}
        </span>
      </div>

      <p className="mt-1 text-[15px] font-sans text-[#737A75] max-w-[700px]">
        {project.subtitle}
      </p>

      <div className="mt-3.5 space-y-3 editorial-prose max-w-[700px]">
        {paragraphs.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-3.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px] font-sans text-[#737A75] leading-relaxed max-w-[700px]">
        {displayTechs.map((tech, idx) => (
          <React.Fragment key={tech}>
            {idx > 0 && <span aria-hidden="true">·</span>}
            <span>{tech}</span>
          </React.Fragment>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 font-sans text-[17px] sm:text-[18px]">
        <Link
          to={`/projects/${project.slug}`}
          className="editorial-link text-[#263B32] py-1.5 inline-flex items-center min-h-[40px]"
          aria-label={`View project details for ${project.title}`}
        >
          View Project
        </Link>

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link py-1.5 inline-flex items-center min-h-[40px]"
            aria-label={`${project.title} GitHub repository`}
          >
            GitHub
          </a>
        )}

        {project.liveDemoUrl && (
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link py-1.5 inline-flex items-center min-h-[40px]"
            aria-label={`${project.title} live demo`}
          >
            Live Demo
          </a>
        )}
      </div>
    </article>
  );
};
