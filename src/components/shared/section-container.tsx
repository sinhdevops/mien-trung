import React from 'react';

interface SectionContainerProps {
  children: React.ReactNode;
  className?: string;
  background?: 'white' | 'beige' | 'sand' | 'gray';
  noPadding?: boolean;
}

export function SectionContainer({ 
  children, 
  className = '', 
  background = 'white',
  noPadding = false
}: SectionContainerProps) {
  const bgClass = {
    white: 'bg-white',
    beige: 'bg-beige',
    sand: 'bg-sand',
    gray: 'bg-gray-50',
  }[background];
  
  const paddingClass = noPadding ? '' : 'py-16 md:py-24';
  
  return (
    <section className={`${bgClass} ${paddingClass} ${className}`}>
      <div className="container mx-auto px-6">
        {children}
      </div>
    </section>
  );
}
