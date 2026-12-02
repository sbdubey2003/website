import React from 'react';

interface StarBorderProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  color?: string;
}

const StarBorder: React.FC<StarBorderProps> = ({
  children,
  className = '',
  innerClassName = '',
  color = '#38bdf8',
}) => {
  return (
    <div className={`relative inline-block rounded-2xl p-[1.5px] overflow-hidden ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-100%] rb-star-spin"
        style={{
          background: `conic-gradient(from 0deg, transparent 0deg, transparent 280deg, ${color} 325deg, #2563eb 360deg)`,
        }}
      />
      <div className={`relative z-10 rounded-[14.5px] ${innerClassName}`}>{children}</div>
    </div>
  );
};

export default StarBorder;
