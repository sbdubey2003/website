import React, { useState, useEffect, useRef } from 'react';
import * as m from 'motion/react-m';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';

export interface StepItem {
  step: string;
  title: string;
  description: string;
}

interface StepperProps {
  steps: StepItem[];
  idPrefix?: string;
}

const Stepper: React.FC<StepperProps> = ({ steps, idPrefix = 'stepper' }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleBeforeMatch = (e: Event) => {
      const target = e.target as HTMLElement | null;
      const idxAttr = target?.getAttribute('data-step-index');
      if (idxAttr !== null && idxAttr !== undefined) {
        setActiveIndex(Number(idxAttr));
      }
    };

    container.addEventListener('beforematch', handleBeforeMatch);
    return () => container.removeEventListener('beforematch', handleBeforeMatch);
  }, []);

  return (
    <div ref={containerRef} className="space-y-6">
      {/* Step Header Track */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3" role="tablist" aria-label="Implementation steps">
        {steps.map((item, idx) => {
          const isActive = idx === activeIndex;
          const isCompleted = idx < activeIndex;
          const tabId = `${idPrefix}-tab-${idx}`;
          const panelId = `${idPrefix}-panel-${idx}`;
          return (
            <button
              key={item.step}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={panelId}
              onClick={() => setActiveIndex(idx)}
              className={`relative text-left p-4 rounded-2xl border-2 transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-blue-50/90 border-primary-600 shadow-sm'
                  : 'bg-slate-50 border-slate-200 hover:bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span
                  className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-extrabold font-mono ${
                    isActive
                      ? 'bg-primary-600 text-white'
                      : isCompleted
                        ? 'bg-emerald-700 text-white'
                        : 'bg-white border border-slate-300 text-slate-700'
                  }`}
                >
                  {isCompleted ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : item.step}
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  Step {item.step}
                </span>
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-900 font-display leading-snug">
                {item.title}
              </div>
              {isActive && (
                <m.div
                  layoutId={`${idPrefix}-indicator`}
                  className="hidden sm:block absolute inset-x-4 bottom-0 h-[3px] rounded-full bg-primary-600"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Step Panels (all rendered with until-found for search/SEO indexing) */}
      <div>
        {steps.map((item, idx) => {
          const isActive = idx === activeIndex;
          const tabId = `${idPrefix}-tab-${idx}`;
          const panelId = `${idPrefix}-panel-${idx}`;
          return (
            <div
              key={item.step}
              id={panelId}
              role="tabpanel"
              aria-labelledby={tabId}
              data-step-index={idx}
              hidden={isActive ? undefined : ('until-found' as unknown as boolean)}
              className="p-6 rounded-2xl bg-gradient-to-r from-slate-50 via-blue-50/40 to-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-primary-700 mb-1">
                  Phase {item.step} of {steps.length}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1.5 font-display">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">{item.description}</p>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                  disabled={activeIndex === 0}
                  aria-label="Previous step"
                  className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-primary-600 hover:text-primary-600 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => Math.min(steps.length - 1, prev + 1))}
                  disabled={activeIndex === steps.length - 1}
                  aria-label="Next step"
                  className="p-2.5 rounded-xl bg-primary-600 text-white hover:bg-primary-700 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Stepper;
