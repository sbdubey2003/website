import React from 'react';
import { Link } from '../router';

export interface Crumb {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: Crumb[];
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-2">
              {idx > 0 && (
                <span aria-hidden="true" className="text-slate-400">
                  /
                </span>
              )}
              {item.to && !isLast ? (
                <Link to={item.to} className="hover:text-primary-600 font-medium transition">
                  {item.label}
                </Link>
              ) : (
                <span className="font-semibold text-slate-900" aria-current={isLast ? 'page' : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
