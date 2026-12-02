import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

export interface AccordionItem {
  question: string;
  answer: string;
}

interface AnimatedAccordionProps {
  items: AccordionItem[];
  idPrefix?: string;
}

const AnimatedAccordion: React.FC<AnimatedAccordionProps> = ({ items, idPrefix = 'faq' }) => {
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>({ 0: true });
  const containerRef = useRef<HTMLDivElement>(null);

  // Sync aria-expanded if browser find-in-page reveals hidden="until-found" content
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleBeforeMatch = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const idxAttr = target.getAttribute('data-faq-index');
      if (idxAttr !== null) {
        const idx = Number(idxAttr);
        setOpenIndices((prev) => ({ ...prev, [idx]: true }));
      }
    };

    container.addEventListener('beforematch', handleBeforeMatch);
    return () => container.removeEventListener('beforematch', handleBeforeMatch);
  }, []);

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div ref={containerRef} className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = Boolean(openIndices[idx]);
        const panelId = `${idPrefix}-panel-${idx}`;
        return (
          <div
            key={item.question}
            className={`rounded-2xl border transition-colors duration-200 ${
              isOpen
                ? 'bg-white border-blue-200 shadow-sm'
                : 'bg-slate-50 border-slate-200/80 hover:bg-white'
            }`}
          >
            <h3 className="font-display">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleIndex(idx)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-bold text-slate-900 rounded-2xl cursor-pointer"
              >
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`w-4 h-4 text-primary-600 flex-shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              data-faq-index={idx}
              // React 19 accepts hidden="until-found"
              hidden={isOpen ? undefined : 'until-found'}
            >
              <div className="px-5 pb-4 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                {item.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AnimatedAccordion;
