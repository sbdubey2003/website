import React, { useRef, useEffect } from 'react';

interface DotGridProps {
  dotSize?: number;
  gap?: number;
  baseColor?: string;
  activeColor?: string;
  proximity?: number;
  className?: string;
}

const DotGrid: React.FC<DotGridProps> = ({
  dotSize = 2,
  gap = 28,
  baseColor = '#cbd5e1',
  activeColor = '#2563eb',
  proximity = 120,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce) or (hover: none)').matches) {
      return;
    }

    let ctx: CanvasRenderingContext2D | null = null;
    let sized = false;
    let rafId = 0;
    const pointer = { x: -9999, y: -9999 };

    const ensureSized = () => {
      if (!ctx) ctx = canvas.getContext('2d');
      if (!ctx) return false;
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH || !sized) {
        canvas.width = targetW;
        canvas.height = targetH;
        canvas.style.width = `${rect.width}px`;
        canvas.style.height = `${rect.height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        sized = true;
      }
      return true;
    };

    const drawActiveCluster = () => {
      if (!ensureSized() || !ctx) return;
      const width = host.clientWidth;
      const height = host.clientHeight;
      ctx.clearRect(0, 0, width, height);

      if (pointer.x < 0 || pointer.y < 0) return;

      const minCol = Math.max(0, Math.floor((pointer.x - proximity) / gap));
      const maxCol = Math.min(Math.ceil(width / gap), Math.ceil((pointer.x + proximity) / gap));
      const minRow = Math.max(0, Math.floor((pointer.y - proximity) / gap));
      const maxRow = Math.min(Math.ceil(height / gap), Math.ceil((pointer.y + proximity) / gap));

      ctx.fillStyle = activeColor;
      for (let r = minRow; r <= maxRow; r++) {
        for (let c = minCol; c <= maxCol; c++) {
          const x = c * gap;
          const y = r * gap;
          const dist = Math.hypot(pointer.x - x, pointer.y - y);
          if (dist < proximity) {
            const strength = 1 - dist / proximity;
            ctx.globalAlpha = 0.25 + strength * 0.6;
            ctx.beginPath();
            ctx.arc(x, y, dotSize * (1 + strength * 0.85), 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(drawActiveCluster);
    };

    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
      if (ctx) {
        ctx.clearRect(0, 0, host.clientWidth, host.clientHeight);
      }
    };

    host.addEventListener('pointermove', onPointerMove, { passive: true });
    host.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [dotSize, gap, activeColor, proximity]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        backgroundImage: `radial-gradient(${baseColor} ${Math.max(1, dotSize * 0.65)}px, transparent ${Math.max(1, dotSize * 0.65)}px)`,
        backgroundSize: `${gap}px ${gap}px`,
        opacity: 0.65,
      }}
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};

export default DotGrid;
