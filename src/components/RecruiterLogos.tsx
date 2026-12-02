import { RECRUITER_PARTNERS } from '../data/siteData';

export function RecruiterLogos({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`grid grid-cols-2 sm:grid-cols-4 gap-4 ${compact ? '' : 'lg:gap-5'}`}>
      {RECRUITER_PARTNERS.map((partner, idx) => (
        <div
          key={partner.id}
          className="group bg-white border border-slate-200 rounded-lg p-5 flex flex-col justify-between hover:border-[#234F85] hover:shadow-md transition-all"
        >
          <div className="flex items-center justify-between gap-2 mb-3">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <rect width="32" height="32" rx="6" fill="#F3F6FA" />
              {idx % 4 === 0 && <path d="M9 22L16 10L23 22H9Z" stroke="#102544" strokeWidth="2.2" />}
              {idx % 4 === 1 && <circle cx="16" cy="16" r="6.5" stroke="#234F85" strokeWidth="2.2" />}
              {idx % 4 === 2 && <rect x="9.5" y="9.5" width="13" height="13" rx="2" stroke="#102544" strokeWidth="2.2" />}
              {idx % 4 === 3 && <path d="M9 16H23M16 9V23" stroke="#C6A15B" strokeWidth="2.4" strokeLinecap="round" />}
            </svg>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 bg-[#F3F6FA] px-2 py-0.5 rounded">
              Demo Logo
            </span>
          </div>
          <div>
            <div className="text-sm font-bold text-[#102544] group-hover:text-[#234F85] transition-colors">
              {partner.name}
            </div>
            <div className="text-xs text-slate-500 mt-0.5">{partner.tagline}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
