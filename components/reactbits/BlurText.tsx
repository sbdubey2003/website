import React from 'react';

interface BlurTextProps {
  text: string;
  delay?: number;
  className?: string;
  as?: 'span' | 'p' | 'div';
}

const BlurText: React.FC<BlurTextProps> = ({
  text,
  delay = 35,
  className = '',
  as = 'span',
}) => {
  const words = text.split(' ');
  const Wrapper = as;

  return (
    <Wrapper className={className}>
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span
            className="inline-block rb-word-rise"
            style={{
              animationDelay: `${Math.min(idx * delay, 240)}ms`,
            }}
          >
            {word}
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </Wrapper>
  );
};

export default BlurText;
