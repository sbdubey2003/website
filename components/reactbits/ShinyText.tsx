import React from 'react';

interface ShinyTextProps {
  text: string;
  className?: string;
}

const ShinyText: React.FC<ShinyTextProps> = ({ text, className = '' }) => {
  return <span className={`rb-shiny-text ${className}`}>{text}</span>;
};

export default ShinyText;
