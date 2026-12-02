import React from 'react';

interface AnimatedListProps {
  children: React.ReactNode[];
  className?: string;
}

const AnimatedList: React.FC<AnimatedListProps> = ({ children, className = '' }) => {
  return (
    <div className={className}>
      {React.Children.map(children, (child, idx) => (
        <div
          key={idx}
          className="rb-word-rise"
          style={{
            animationDelay: `${idx * 45}ms`,
          }}
        >
          {child}
        </div>
      ))}
    </div>
  );
};

export default AnimatedList;
