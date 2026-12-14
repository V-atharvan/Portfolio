import React from 'react';
import {
  House,
  UserRound,
  Folder,
  BriefcaseBusiness,
  Mail,
} from 'lucide-react';
import { navigationConfig } from '../../config/navigation';

interface BottomNavProps {
  activeNavId: string;
  onNavigate: (sectionId: string) => void;
}

function getNavIcon(sectionId: string, isActive: boolean) {
  const iconProps = {
    className: 'w-[18px] h-[18px] sm:w-5 sm:h-5 shrink-0',
    strokeWidth: isActive ? 2.2 : 1.75,
    'aria-hidden': true as const,
  };

  switch (sectionId) {
    case 'hero':
      return <House {...iconProps} />;
    case 'about':
      return <UserRound {...iconProps} />;
    case 'projects':
      return <Folder {...iconProps} />;
    case 'experience':
      return <BriefcaseBusiness {...iconProps} />;
    case 'contact':
    default:
      return <Mail {...iconProps} />;
  }
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeNavId,
  onNavigate,
}) => {
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    onNavigate(sectionId);
  };

  return (
    <nav
      aria-label="Mobile Navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 w-full bg-[#FFFFFF] border-t border-[#E5E7E2]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="grid grid-cols-5 max-w-[1000px] mx-auto px-1 sm:px-4">
        {navigationConfig.links.map((link) => {
          const isActive = activeNavId === link.sectionId;

          return (
            <a
              key={link.sectionId}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.sectionId)}
              aria-current={isActive ? 'page' : undefined}
              className={`min-h-[54px] py-1.5 px-1 flex flex-col items-center justify-center gap-1 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#263B32] rounded-sm ${
                isActive
                  ? 'text-[#263B32] font-bold'
                  : 'text-[#737A75] hover:text-[#263B32] font-normal'
              }`}
            >
              <span
                className={`inline-flex items-center justify-center px-2.5 py-0.5 rounded-full transition-colors duration-150 ${
                  isActive ? 'bg-[#E9EEE7]' : 'bg-transparent'
                }`}
              >
                {getNavIcon(link.sectionId, isActive)}
              </span>
              <span className="text-[11px] sm:text-xs leading-none tracking-tight whitespace-nowrap">
                {link.name}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
};
