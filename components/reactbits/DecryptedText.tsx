import React, { useState, useEffect, useRef } from 'react';

interface DecryptedTextProps {
  text: string;
  className?: string;
  speed?: number;
  animateOn?: 'hover' | 'view';
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-<>';

const DecryptedText: React.FC<DecryptedTextProps> = ({
  text,
  className = '',
  speed = 28,
  animateOn = 'hover',
}) => {
  const [displayText, setDisplayText] = useState(text);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const containerRef = useRef<HTMLSpanElement>(null);
  const hasPlayedView = useRef(false);

  const runScramble = () => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (timerRef.current) clearInterval(timerRef.current);
    let iteration = 0;

    timerRef.current = setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < iteration) return text[idx];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('')
      );

      iteration += 0.6;
      if (iteration >= text.length) {
        if (timerRef.current) clearInterval(timerRef.current);
        setDisplayText(text);
      }
    }, speed);
  };

  useEffect(() => {
    setDisplayText(text);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [text]);

  useEffect(() => {
    if (animateOn !== 'view' || !containerRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasPlayedView.current) {
          hasPlayedView.current = true;
          runScramble();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [animateOn, text]);

  return (
    <span
      ref={containerRef}
      onMouseEnter={animateOn === 'hover' ? runScramble : undefined}
      className={className}
    >
      {displayText}
    </span>
  );
};

export default DecryptedText;
