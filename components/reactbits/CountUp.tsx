import React, { useEffect, useRef, useState } from 'react';

interface CountUpProps {
  to: number;
  from?: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  locale?: string;
  className?: string;
}

const CountUp: React.FC<CountUpProps> = ({
  to,
  from = 0,
  duration = 900,
  decimals = 0,
  prefix = '',
  suffix = '',
  locale = 'en-IN',
  className = '',
}) => {
  // Initialize to final target so SSR & first paint match real values immediately
  const [displayValue, setDisplayValue] = useState<number>(to);
  const prevTargetRef = useRef<number>(to);
  const elRef = useRef<HTMLSpanElement>(null);
  const hasAnimatedView = useRef(false);

  const formatNum = (val: number) => {
    const fixed = decimals > 0 ? Number(val.toFixed(decimals)) : Math.round(val);
    return fixed.toLocaleString(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  };

  const animateBetween = (startVal: number, endVal: number, ms: number) => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(endVal);
      return;
    }

    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / ms, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(startVal + (endVal - startVal) * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(endVal);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  };

  // Animate smoothly when target updates dynamically (e.g. AMC Estimator)
  useEffect(() => {
    if (prevTargetRef.current !== to) {
      const start = prevTargetRef.current;
      prevTargetRef.current = to;
      return animateBetween(start, to, 420);
    }
  }, [to]);

  // Animate gently on scroll into view for static KPIs
  useEffect(() => {
    if (!elRef.current || hasAnimatedView.current || from === to) return;
    const el = elRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimatedView.current) {
          hasAnimatedView.current = true;
          animateBetween(from, to, duration);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [from, to, duration]);

  return (
    <span ref={elRef} className={`tabular-nums ${className}`}>
      {prefix}
      {formatNum(displayValue)}
      {suffix}
    </span>
  );
};

export default CountUp;
