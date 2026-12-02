import React from 'react';

interface GlareHoverProps {
  children: React.ReactNode;
  className?: string;
}

const GlareHover: React.FC<GlareHoverProps> = ({ children, className = '' }) => {
  return (
    <div className={`relative overflow-hidden group/glare ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover/glare:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/35 to-transparent -skew-x-12 z-20"
      />
      {children}
    </div>
  );
};

export default GlareHover;
