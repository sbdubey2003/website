import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';

interface LogoLoopItem {
  id: string;
  label: string;
  node: React.ReactNode;
  onClick?: () => void;
}

interface LogoLoopProps {
  items: LogoLoopItem[];
  className?: string;
  pauseLabel?: string;
}

const LogoLoop: React.FC<LogoLoopProps> = ({
  items,
  className = '',
  pauseLabel = 'partner marquee',
}) => {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className={`relative ${className}`}>
      <div className="flex items-center justify-end mb-2.5 px-1">
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition min-h-[28px]"
          aria-label={isPaused ? `Play ${pauseLabel}` : `Pause ${pauseLabel}`}
        >
          {isPaused ? (
            <>
              <Play className="w-3 h-3" aria-hidden="true" />
              <span>Play Ticker</span>
            </>
          ) : (
            <>
              <Pause className="w-3 h-3" aria-hidden="true" />
              <span>Pause Ticker</span>
            </>
          )}
        </button>
      </div>

      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-50 via-white to-slate-50 border border-slate-200/90 py-5 shadow-sm">
        {/* Subtle edge fade masks */}
        <div
          aria-hidden="true"
          className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none"
        />

        <div
          className={`flex animate-marquee space-x-6 sm:space-x-8 items-center ${
            isPaused ? 'rb-marquee-paused' : ''
          }`}
        >
          {items.map((item) => (
            <button
              type="button"
              key={`a-${item.id}`}
              onClick={item.onClick}
              title={`Authorized Partner: ${item.label}`}
              aria-label={`Inquire about ${item.label}`}
              className="h-14 px-6 py-2.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs hover:shadow-md hover:border-blue-400 hover:scale-105 transition-all duration-200 flex items-center justify-center flex-shrink-0 cursor-pointer group"
            >
              <div className="flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                {item.node}
              </div>
            </button>
          ))}
          {items.map((item) => (
            <button
              type="button"
              key={`b-${item.id}`}
              onClick={item.onClick}
              tabIndex={-1}
              aria-hidden="true"
              className="h-14 px-6 py-2.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs hover:shadow-md hover:border-blue-400 hover:scale-105 transition-all duration-200 flex items-center justify-center flex-shrink-0 cursor-pointer group"
            >
              <div className="flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                {item.node}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LogoLoop;
