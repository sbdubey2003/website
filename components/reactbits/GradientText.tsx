import React from 'react';

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  colors?: string[];
}

const GradientText: React.FC<GradientTextProps> = ({
  children,
  className = '',
  colors = ['#1e40af', '#2563eb', '#06b6d4', '#0d9488', '#2563eb'],
}) => {
  return (
    <span
      className={`inline-block bg-clip-text text-transparent rb-gradient-text ${className}`}
      style={{
        backgroundImage: `linear-gradient(90deg, ${colors.join(', ')})`,
        backgroundSize: '250% 100%',
      }}
    >
      {children}
    </span>
  );
};

export default GradientText;
