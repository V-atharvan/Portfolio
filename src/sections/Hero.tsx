import React from 'react';
import { personalConfig } from '../config/personal';
import { socialConfig } from '../config/social';
import { Container } from '../components/layout/Container';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  return (
    <section id="hero" className="pt-2 sm:pt-4 pb-12 sm:pb-14 bg-[#F7F7F2]">
      <Container>
        <div className="max-w-[66ch]">
          <h1 className="hero-title-clamp font-sans font-bold tracking-tight text-[#303632]">
            {personalConfig.heroGreeting}
          </h1>

          <p className="mt-2 text-[15px] sm:text-[16px] font-sans text-[#737A75]">
            {personalConfig.professionalRole}
          </p>

          <div className="mt-5 space-y-4 editorial-prose">
            {personalConfig.heroParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-[17px] sm:text-[18px] text-[#737A75]">
            <a
              href={socialConfig.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link"
              aria-label={socialConfig.github.ariaLabel}
            >
              GitHub
            </a>
            <a
              href={socialConfig.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link"
              aria-label={socialConfig.linkedin.ariaLabel}
            >
              LinkedIn
            </a>
            <a
              href={socialConfig.email.url}
              className="editorial-link"
              aria-label={socialConfig.email.ariaLabel}
            >
              Email
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="editorial-link focus:outline-none focus-visible:ring-2 focus-visible:ring-[#263B32] rounded-sm"
            >
              Resume
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
};
