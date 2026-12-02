import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Search, ArrowRight, X, Sparkles, Calculator, FileText, Phone } from 'lucide-react';
import { SERVICE_OFFERINGS } from '../data/servicesData';
import { BLOG_POSTS } from '../data/blogData';
import { SITE_CONFIG } from '../data/siteConfig';
import { useRouter } from '../router';

interface SearchEntry {
  title: string;
  subtitle: string;
  category: 'Service' | 'Guide' | 'Quick Action';
  to: string;
  keywords: string;
}

const QuickSearchModal: React.FC = () => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const { navigate } = useRouter();

  const entries: SearchEntry[] = useMemo(
    () => [
      ...SERVICE_OFFERINGS.map((s) => ({
        title: s.shortTitle,
        subtitle: s.summary,
        category: 'Service' as const,
        to: s.path,
        keywords: `${s.name} ${s.brands.join(' ')} ${s.deliverables.join(' ')}`,
      })),
      {
        title: 'Interactive IT AMC Cost Estimator',
        subtitle: 'Calculate annual maintenance rates for PCs, CCTV cameras & servers',
        category: 'Quick Action',
        to: '/#amc-calculator',
        keywords: 'amc price cost calculator estimator rate',
      },
      {
        title: 'Request Commercial Quote / Site Audit',
        subtitle: 'Send requirements to N4T engineering desk or call +91 7988678921',
        category: 'Quick Action',
        to: '/contact',
        keywords: 'contact quote faridabad email phone whatsapp address',
      },
      {
        title: 'About N4T & OEM Partnerships',
        subtitle: 'Dell, HP, Lenovo, Cisco, Fortinet, Hikvision, CP Plus, APC authorized channels',
        category: 'Quick Action',
        to: '/about',
        keywords: 'about company partnerships oem dell hp lenovo cisco',
      },
      ...BLOG_POSTS.map((p) => ({
        title: p.title,
        subtitle: p.excerpt,
        category: 'Guide' as const,
        to: p.path,
        keywords: `${p.category} ${p.title}`,
      })),
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 7);
    return entries.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [entries, query]);

  useEffect(() => {
    const openDialog = () => {
      const dialog = dialogRef.current;
      if (dialog && !dialog.open) {
        dialog.showModal();
        setTimeout(() => inputRef.current?.focus(), 40);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openDialog();
      }
    };

    window.addEventListener('open-n4t-search', openDialog);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('open-n4t-search', openDialog);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSelect = (to: string) => {
    dialogRef.current?.close();
    setQuery('');
    navigate(to);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="quick-finder-title"
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          dialogRef.current.close();
        }
      }}
      className="m-auto w-[92vw] max-w-2xl rounded-3xl border border-slate-200 bg-white p-0 shadow-2xl backdrop:bg-slate-900/50 backdrop:backdrop-blur-xs"
    >
      <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center gap-3">
        <Search className="w-5 h-5 text-primary-600 flex-shrink-0" aria-hidden="true" />
        <label htmlFor="quick-finder-input" id="quick-finder-title" className="sr-only">
          Search N4T services, OEM brands, and guides
        </label>
        <input
          ref={inputRef}
          id="quick-finder-input"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search laptops, CAT6 cabling, CCTV, AMC rates, Dell, Cisco..."
          className="flex-1 bg-transparent text-sm sm:text-base text-slate-900 placeholder-slate-500 focus:outline-none"
        />
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close quick finder"
          className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div className="max-h-[60vh] overflow-y-auto p-3 space-y-1.5 bg-slate-50/70">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-600">
            No matching service found. Try searching &ldquo;AMC&rdquo;, &ldquo;CCTV&rdquo;, &ldquo;Wi-Fi&rdquo;, or{' '}
            <button
              type="button"
              onClick={() => handleSelect('/contact')}
              className="text-primary-600 font-bold hover:underline cursor-pointer"
            >
              contact our engineering desk
            </button>
            .
          </div>
        ) : (
          filtered.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => handleSelect(item.to)}
              className="w-full text-left p-3.5 rounded-2xl bg-white hover:bg-blue-50/70 border border-slate-200/80 hover:border-blue-300 transition flex items-center justify-between gap-3 group cursor-pointer"
            >
              <div className="flex items-start gap-3 min-w-0">
                <div className="p-2 rounded-xl bg-blue-50 text-primary-600 flex-shrink-0 mt-0.5">
                  {item.category === 'Service' && <Sparkles className="w-4 h-4" aria-hidden="true" />}
                  {item.category === 'Guide' && <FileText className="w-4 h-4" aria-hidden="true" />}
                  {item.category === 'Quick Action' && <Calculator className="w-4 h-4" aria-hidden="true" />}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-bold text-slate-900 group-hover:text-primary-700">
                      {item.title}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 truncate mt-0.5">{item.subtitle}</p>
                </div>
              </div>
              <ArrowRight
                className="w-4 h-4 text-slate-500 group-hover:text-primary-600 group-hover:translate-x-0.5 transition flex-shrink-0"
                aria-hidden="true"
              />
            </button>
          ))
        )}
      </div>

      <div className="px-4 py-3 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <span>Tip: Press Esc to close</span>
        <a
          href={SITE_CONFIG.phones[0].href}
          className="inline-flex items-center gap-1.5 font-bold text-primary-700 hover:underline"
        >
          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
          <span>24x7 Desk: {SITE_CONFIG.phones[0].display}</span>
        </a>
      </div>
    </dialog>
  );
};

export default QuickSearchModal;
