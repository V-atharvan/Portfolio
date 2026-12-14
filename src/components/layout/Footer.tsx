import React from 'react';
import { personalConfig } from '../../config/personal';
import { socialConfig } from '../../config/social';
import { Container } from './Container';

const currentYear = new Date().getFullYear();

interface FooterProps {
  onOpenResume: () => void;
  onScrollToTop?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume, onScrollToTop }) => {
  const scrollToTop = () => {
    if (onScrollToTop) {
      onScrollToTop();
      return;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="bg-[#F7F7F2] border-t border-[#E5E7E2] mt-4 text-[#737A75]">
      <Container className="py-8 sm:py-10 lg:py-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[14px] sm:text-sm font-sans">
          <div className="leading-relaxed">
            <span className="text-[#303632] font-medium">
              © {currentYear} Atharva Vaddepalli
            </span>
            <span className="mx-2 text-[#E5E7E2]" aria-hidden="true">
              ·
            </span>
            <span className="inline-block">{personalConfig.education.location}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={socialConfig.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1.5 hover:text-[#263B32] hover:underline underline-offset-4 transition-colors"
            >
              GitHub
            </a>
            <a
              href={socialConfig.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1.5 hover:text-[#263B32] hover:underline underline-offset-4 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={socialConfig.email.url}
              className="py-1.5 hover:text-[#263B32] hover:underline underline-offset-4 transition-colors"
            >
              Email
            </a>
            {socialConfig.whatsapp.isAvailable && (
              <a
                href={socialConfig.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1.5 hover:text-[#263B32] hover:underline underline-offset-4 transition-colors"
              >
                WhatsApp
              </a>
            )}
            <button
              type="button"
              onClick={onOpenResume}
              className="py-1.5 hover:text-[#263B32] hover:underline underline-offset-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#263B32] rounded"
            >
              Resume
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              className="py-1.5 text-[#263B32] hover:underline underline-offset-4 font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#263B32] rounded"
              aria-label="Scroll to top of page"
            >
              Top ↑
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
};
