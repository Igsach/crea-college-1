import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, ArrowRight, Building2, BookOpen, Users, Newspaper, Bell, Download } from 'lucide-react';
import { DEPARTMENTS } from '../data/departmentsData';
import { ACADEMIC_PROGRAMS } from '../data/programsData';
import { FACULTY_DIRECTORY } from '../data/facultyData';
import { NEWS_AND_EVENTS, NOTICES_CIRCULARS, DOWNLOAD_RESOURCES } from '../data/newsNoticesDownloadsData';

interface SearchEntry {
  title: string;
  subtitle: string;
  category: 'Page' | 'Department' | 'Program' | 'Faculty' | 'News & Event' | 'Notice' | 'Download';
  to: string;
  keywords: string;
}

const STATIC_PAGE_ENTRIES: SearchEntry[] = [
  { title: 'Home', subtitle: 'Crea College Main Institutional Portal', category: 'Page', to: '/', keywords: 'home overview stats hero' },
  { title: 'About the College', subtitle: 'History, Accreditation, Vision & Institutional Milestones', category: 'Page', to: '/about', keywords: 'about history naac nba autonomous' },
  { title: 'Leadership & Governance', subtitle: 'Chancellor, Principal, Deans & Academic Council', category: 'Page', to: '/leadership', keywords: 'leadership chancellor principal deans registrar' },
  { title: 'Academics & Pedagogy', subtitle: 'NEP-Aligned Credit System, Honors & Minors', category: 'Page', to: '/academics', keywords: 'academics curriculum calendar evaluation' },
  { title: 'Admissions Portal', subtitle: 'Eligibility, Dates, Fees, Enquiry & Prospectus', category: 'Page', to: '/admissions', keywords: 'admissions apply fees scholarship dates faq' },
  { title: 'Placements & Career Development', subtitle: 'Demo Placement Statistics, Recruiters & Student Stories', category: 'Page', to: '/placements', keywords: 'placements package recruiters internships tpo' },
  { title: 'Research & Innovation', subtitle: 'Centers of Excellence, Grants, Patents & Incubation', category: 'Page', to: '/research', keywords: 'research grants patents innovation startup' },
  { title: 'Campus & Infrastructure', subtitle: 'Library, Labs, Innovation Centre, Hostel, Sports & Transit', category: 'Page', to: '/campus', keywords: 'campus library hostel auditorium cafeteria sports bus' },
  { title: 'Student Life & Clubs', subtitle: 'Technical Societies, Cultural Fests, NSS & Mentorship', category: 'Page', to: '/student-life', keywords: 'student life clubs societies sports nss' },
  { title: 'Alumni Association', subtitle: 'Notable Alumni, Chapters & Mentorship Network', category: 'Page', to: '/alumni', keywords: 'alumni chapters network registration' },
  { title: 'Contact Us', subtitle: 'Campus Address, Map, Directory & Enquiry Form', category: 'Page', to: '/contact', keywords: 'contact map phone email address' },
];

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GlobalSearchModal({ isOpen, onClose }: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const allEntries = useMemo<SearchEntry[]>(() => {
    const deptEntries: SearchEntry[] = DEPARTMENTS.map((d) => ({
      title: `Department of ${d.name}`,
      subtitle: `${d.school} • ${d.hod.name}`,
      category: 'Department',
      to: `/departments/${d.slug}`,
      keywords: `${d.code} ${d.tagline} ${d.labs.map((l) => l.name).join(' ')}`,
    }));
    const progEntries: SearchEntry[] = ACADEMIC_PROGRAMS.map((p) => ({
      title: p.title,
      subtitle: `${p.level} • ${p.duration} • ${p.departmentName}`,
      category: 'Program',
      to: '/programs',
      keywords: `${p.code} ${p.degree} ${p.eligibility}`,
    }));
    const facultyEntries: SearchEntry[] = FACULTY_DIRECTORY.map((f) => ({
      title: f.name,
      subtitle: `${f.designation} • ${f.departmentName}`,
      category: 'Faculty',
      to: '/faculty',
      keywords: `${f.specialization.join(' ')} ${f.qualification}`,
    }));
    const newsEntries: SearchEntry[] = NEWS_AND_EVENTS.map((n) => ({
      title: n.title,
      subtitle: `${n.type} • ${n.date}`,
      category: 'News & Event',
      to: `/news-events/${n.slug}`,
      keywords: `${n.department} ${n.summary}`,
    }));
    const noticeEntries: SearchEntry[] = NOTICES_CIRCULARS.map((n) => ({
      title: n.title,
      subtitle: `${n.category} • Ref: ${n.refNo}`,
      category: 'Notice',
      to: '/notices',
      keywords: `${n.issuedBy} ${n.summary}`,
    }));
    const downloadEntries: SearchEntry[] = DOWNLOAD_RESOURCES.map((dl) => ({
      title: dl.title,
      subtitle: `${dl.category} • ${dl.fileType}`,
      category: 'Download',
      to: '/downloads',
      keywords: dl.description,
    }));

    return [
      ...STATIC_PAGE_ENTRIES,
      ...deptEntries,
      ...progEntries,
      ...facultyEntries,
      ...newsEntries,
      ...noticeEntries,
      ...downloadEntries,
    ];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return allEntries.slice(0, 8);
    }
    return allEntries
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [query, allEntries]);

  if (!isOpen) return null;

  const getIcon = (cat: SearchEntry['category']) => {
    switch (cat) {
      case 'Department':
        return <Building2 className="w-4 h-4 text-[#234F85]" />;
      case 'Program':
        return <BookOpen className="w-4 h-4 text-[#234F85]" />;
      case 'Faculty':
        return <Users className="w-4 h-4 text-[#234F85]" />;
      case 'News & Event':
        return <Newspaper className="w-4 h-4 text-[#C6A15B]" />;
      case 'Notice':
        return <Bell className="w-4 h-4 text-[#C6A15B]" />;
      case 'Download':
        return <Download className="w-4 h-4 text-[#234F85]" />;
      default:
        return <ArrowRight className="w-4 h-4 text-[#102544]" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#102544]/65 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search Crea College website"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 sm:px-5 py-4 border-b border-slate-200 bg-[#F3F6FA]">
          <Search className="w-5 h-5 text-[#102544] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search programs, departments, faculty, notices, placements, or downloads..."
            className="w-full bg-transparent text-sm sm:text-base text-[#102544] placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md text-slate-500 hover:text-[#102544] hover:bg-slate-200/70 transition-colors"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-slate-100">
          {!query.trim() && (
            <div className="px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 bg-white">
              Quick Navigation & Popular Resources
            </div>
          )}

          {results.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-sm font-semibold text-[#102544]">No matching records found for “{query}”.</p>
              <p className="text-xs text-slate-500 mt-1">
                Try searching for Computer Engineering, B.Tech, MBA, Admissions, Scholarships, or Library.
              </p>
            </div>
          ) : (
            results.map((item, idx) => (
              <Link
                key={`${item.to}-${item.title}-${idx}`}
                to={item.to}
                onClick={onClose}
                className="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-[#F3F6FA] transition-colors group"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="mt-0.5 p-2 rounded-lg bg-[#F3F6FA] group-hover:bg-white border border-slate-200/70 shrink-0">
                    {getIcon(item.category)}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#102544] group-hover:text-[#234F85] truncate">
                      {item.title}
                    </div>
                    <div className="text-xs text-slate-500 truncate mt-0.5">{item.subtitle}</div>
                  </div>
                </div>
                <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-slate-100 text-[#234F85]">
                  {item.category}
                </span>
              </Link>
            ))
          )}
        </div>

        <div className="px-5 py-2.5 bg-[#F3F6FA] border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Press ESC to close</span>
          <span>{allEntries.length} indexed institutional records</span>
        </div>
      </div>
    </div>
  );
}
