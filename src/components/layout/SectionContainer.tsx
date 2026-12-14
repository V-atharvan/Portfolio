import React from 'react';
import { Container } from './Container';

interface SectionContainerProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  hasBorderTop?: boolean;
  background?: 'primary' | 'white' | 'muted';
}

export const SectionContainer: React.FC<SectionContainerProps> = ({
  id,
  children,
  className = '',
  hasBorderTop = true,
}) => {
  return (
    <section
      id={id}
      className={`py-12 sm:py-16 lg:py-20 bg-[#F7F7F2] scroll-mt-6 ${
        hasBorderTop ? 'border-t border-[#E5E7E2]' : ''
      } ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
};
