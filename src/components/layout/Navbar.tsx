import React from 'react';
import { navigationConfig } from '../../config/navigation';
import { Container } from './Container';

interface NavbarProps {
  activeNavId: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeNavId, onNavigate }) => {
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    onNavigate(sectionId);
  };

  return (
    <header className="hidden lg:block bg-[#F7F7F2] pt-12 lg:pt-14 pb-8 lg:pb-10">
      <Container>
        <nav
          className="flex flex-wrap items-center gap-x-7 gap-y-2"
          aria-label="Main Navigation"
        >
          {navigationConfig.links.map((link) => {
            const isActive = activeNavId === link.sectionId;

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.sectionId)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-[17px] font-sans lowercase py-1 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#263B32] rounded-sm ${
                  isActive
                    ? 'text-[#263B32] font-bold underline underline-offset-4 decoration-[#263B32]/60'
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
