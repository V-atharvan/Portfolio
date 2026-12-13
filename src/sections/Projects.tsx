import React from 'react';
import { SectionContainer } from '../components/layout/SectionContainer';
import { SectionHeading } from '../components/common/SectionHeading';
import { projects } from '../data/projects';
import { ProjectGrid } from '../components/projects/ProjectGrid';
import { socialConfig } from '../config/social';

export const Projects: React.FC = () => {
  return (
    <SectionContainer id="projects">
      <SectionHeading
        title="Things I've been building"
        subtitle="Selected backend architectures, research software, and applied machine learning prototypes."
      />

      <ProjectGrid projects={projects} />

      <div className="mt-8 pt-6 border-t border-[#E5E7E2] editorial-prose text-[17px] text-[#737A75]">
        <span>More repositories and experiments are available on </span>
        <a
          href={socialConfig.github.url}
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-link"
          aria-label="Explore all public repositories on GitHub"
        >
          GitHub
        </a>
        <span>.</span>
      </div>
    </SectionContainer>
  );
};
