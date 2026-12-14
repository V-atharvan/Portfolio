import React from 'react';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}

export const Container: React.FC<ContainerProps> = ({
  children,
  className = '',
  as: Component = 'div',
}) => {
  return (
    <Component
      className={`w-[calc(100%-32px)] xs:w-[calc(100%-40px)] sm:w-[calc(100%-64px)] md:w-[calc(100%-80px)] max-w-[1000px] mx-auto ${className}`}
    >
      {children}
    </Component>
  );
};
