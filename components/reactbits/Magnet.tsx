import React, { useRef } from 'react';

interface MagnetProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  padding?: number;
}

const Magnet: React.FC<MagnetProps> = ({ children, className = '', strength = 0.16 }) => {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const dx = Math.max(-9, Math.min(9, (e.clientX - (rect.left + rect.width / 2)) * strength));
    const dy = Math.max(-7, Math.min(7, (e.clientY - (rect.top + rect.height / 2)) * strength));
    ref.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handlePointerLeave = () => {
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)' }}
      className={`inline-block ${className}`}
    >
      {children}
    </div>
  );
};

export default Magnet;
