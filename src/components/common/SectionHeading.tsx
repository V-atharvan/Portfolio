import React from 'react';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  subtitle,
  align = 'left',
  className = '',
}) => {
  const isCenter = align === 'center';

  return (
    <div className={`mb-7 sm:mb-9 ${isCenter ? 'text-center max-w-[700px] mx-auto' : 'max-w-[700px]'} ${className}`}>
      <h2 className="section-title-clamp font-sans font-bold tracking-tight text-[#303632]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 font-sans text-[17px] sm:text-[18px] text-[#737A75] leading-[1.6]">
          {subtitle}
        </p>
      )}
    </div>
  );
};
