import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageBannerProps {
  items: BreadcrumbItem[];
}

export default function PageBanner({ items }: PageBannerProps) {
  return (
    <div className="pt-24 sm:pt-28 pb-4 bg-slate-50/80 border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-slate-500"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-1 hover:text-[#714B67] transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>

          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <Fragment key={`${item.label}-${idx}`}>
                <span aria-hidden="true" className="text-slate-400 font-normal select-none">
                  &gt;
                </span>
                {item.to && !isLast ? (
                  <Link
                    to={item.to}
                    className="hover:text-[#714B67] transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-[#714B67] font-bold" aria-current="page">
                    {item.label}
                  </span>
                )}
              </Fragment>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
