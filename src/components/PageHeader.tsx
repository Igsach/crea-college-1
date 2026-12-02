import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  image?: string;
}

export function PageHeader({ eyebrow, title, description, breadcrumbs, image }: PageHeaderProps) {
  return (
    <section className="relative bg-[#102544] text-white overflow-hidden border-b border-[#234F85]/40">
      {image && (
        <div className="absolute inset-0">
          <img
            src={image}
            alt=""
            className="w-full h-full object-cover opacity-20"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102544] via-[#102544]/90 to-[#102544]/75" />
        </div>
      )}
      {!image && (
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 20%, #C6A15B 0%, transparent 45%), radial-gradient(circle at 15% 80%, #234F85 0%, transparent 50%)',
          }}
        />
      )}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-300 mb-5">
          <Link to="/" className="hover:text-[#C6A15B] transition-colors">
            Home
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <span key={idx} className="inline-flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 text-[#C6A15B]" aria-hidden="true" />
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-[#C6A15B] transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-white font-medium">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#C6A15B] mb-3">
            {eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.15]">
            {title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
