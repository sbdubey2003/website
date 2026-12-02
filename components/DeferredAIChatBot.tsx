import React, { useState, useEffect } from 'react';
import { Bot } from 'lucide-react';
import Magnet from './reactbits/Magnet';

const DeferredAIChatBot: React.FC = () => {
  const [ChatBotComponent, setChatBotComponent] = useState<React.ComponentType<{ defaultOpen?: boolean }> | null>(null);
  const [openOnMount, setOpenOnMount] = useState(false);

  const loadWidget = (openImmediately: boolean) => {
    if (openImmediately) {
      setOpenOnMount(true);
    }
    import('./AIChatBot')
      .then((mod) => {
        setChatBotComponent(() => mod.default);
      })
      .catch(() => {
        // Ignore chunk load failure until user retries
      });
  };

  useEffect(() => {
    const handleOpenRequest = () => {
      loadWidget(true);
    };
    window.addEventListener('open-n4t-chatbot', handleOpenRequest);

    let timerId: ReturnType<typeof setTimeout> | undefined;
    const scheduleIdleLoad = () => {
      const win = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      };
      if (typeof win.requestIdleCallback === 'function') {
        win.requestIdleCallback(() => loadWidget(false), { timeout: 3000 });
      } else {
        timerId = globalThis.setTimeout(() => loadWidget(false), 2000);
      }
    };

    if (document.readyState === 'complete') {
      scheduleIdleLoad();
    } else {
      window.addEventListener('load', scheduleIdleLoad, { once: true });
    }

    return () => {
      window.removeEventListener('open-n4t-chatbot', handleOpenRequest);
      if (timerId !== undefined) globalThis.clearTimeout(timerId);
    };
  }, []);

  if (ChatBotComponent) {
    return <ChatBotComponent defaultOpen={openOnMount} />;
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      <Magnet padding={22} strength={0.14}>
        <button
          type="button"
          onClick={() => loadWidget(true)}
          className="relative group flex items-center space-x-2.5 px-5 py-3.5 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 text-white shadow-2xl hover:shadow-blue-500/50 hover:scale-105 active:scale-95 transition-all duration-300 focus:outline-none border border-white/25 cursor-pointer"
          aria-label="Ask N4T AI 24x7 IT Quotes and Help"
        >
          <span className="relative z-10 flex items-center justify-center w-8 h-8 rounded-full bg-white/15 border border-white/20" aria-hidden="true">
            <Bot className="w-5 h-5 text-white" />
          </span>
          <div className="relative z-10 text-left">
            <div className="font-bold text-xs sm:text-sm tracking-wide flex items-center space-x-1.5 leading-tight">
              <span>Ask N4T AI</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true"></span>
            </div>
            <div className="text-[10px] text-cyan-100 font-medium leading-tight">24x7 IT Quotes &amp; Help</div>
          </div>
        </button>
      </Magnet>
    </div>
  );
};

export default DeferredAIChatBot;
