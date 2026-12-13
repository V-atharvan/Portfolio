import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { navigationConfig } from '../../config/navigation';
import { Container } from './Container';

const SECTION_TO_NAV_MAP: Record<string, string> = {
  hero: 'hero',
  about: 'about',
  skills: 'about',
  projects: 'projects',
  experience: 'experience',
  achievements: 'experience',
  education: 'experience',
  contact: 'contact',
};

const TRACKED_SECTION_IDS = Object.keys(SECTION_TO_NAV_MAP);

export const Navbar: React.FC = () => {
  const [activeNavId, setActiveNavId] = useState('hero');
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === '/';
  const isProjectPage = location.pathname.startsWith('/projects/');

  useEffect(() => {
    if (!isHomePage) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;

      for (let i = TRACKED_SECTION_IDS.length - 1; i >= 0; i--) {
        const id = TRACKED_SECTION_IDS[i];
        const element = document.getElementById(id);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveNavId(SECTION_TO_NAV_MAP[id]);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHomePage]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();

    if (isHomePage) {
      if (sectionId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setActiveNavId('hero');
        return;
      }

      const element = document.getElementById(sectionId);
      if (element) {
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - 24;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    } else {
      navigate(sectionId === 'hero' ? '/' : `/#${sectionId}`);
    }
  };

  return (
    <header className="bg-[#F7F7F2] pt-10 sm:pt-14 pb-6 sm:pb-8">
      <Container>
        <nav
          className="flex flex-wrap items-center gap-x-4 xs:gap-x-5 sm:gap-x-6 gap-y-2"
          aria-label="Main Navigation"
        >
          {navigationConfig.links.map((link) => {
            const isActive = isProjectPage
              ? link.sectionId === 'projects'
              : activeNavId === link.sectionId;

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.sectionId)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-[16px] sm:text-[17px] font-sans lowercase py-1 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#263B32] rounded-sm ${
                  isActive
                    ? 'text-[#303632] font-bold'
                    : 'text-[#737A75] hover:text-[#263B32] font-normal'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>
      </Container>
    </header>
  );
};
