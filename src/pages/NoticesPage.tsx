import { useMemo, useState } from 'react';
import { Bell, Download, Search } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { NOTICES_CIRCULARS } from '../data/newsNoticesDownloadsData';
import { triggerDocumentDownload } from '../utils/downloadHelper';
import { usePageSEO } from '../utils/seo';

export function NoticesPage() {
  usePageSEO(
    'Notices & Circulars',
    'Official academic, examination, admission, scholarship, and placement notices issued by Crea College administration.'
  );

  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  const categories = ['All', 'Academic', 'Examinations', 'Admissions', 'Scholarships', 'Placements'];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return NOTICES_CIRCULARS.filter((n) => {
      const catMatch = category === 'All' || n.category === category;
      const qMatch =
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.refNo.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [category, search]);

  return (
    <div>
      <PageHeader
        eyebrow="Office of the Registrar & Dean"
        title="Notices & Official Circulars"
        description="Verified statutory announcements, examination schedules, academic calendars, and scholarship circulars for students and faculty."
        breadcrumbs={[{ label: 'Notices & Circulars' }]}
      />

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-5 rounded-2xl bg-[#F3F6FA] border border-slate-200 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors ${
                    category === cat
                      ? 'bg-[#102544] text-[#C6A15B]'
                      : 'bg-white text-[#253247] border border-slate-200 hover:border-[#234F85]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by circular title or Ref No..."
                aria-label="Search notices"
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 bg-white text-sm text-[#102544] focus:outline-none focus:border-[#234F85]"
              />
            </div>
          </div>

          <div className="space-y-4">
            {filtered.map((notice) => (
              <article
                key={notice.id}
                className="p-6 rounded-xl border border-slate-200 bg-white hover:border-[#234F85] transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="px-2.5 py-0.5 rounded bg-[#102544] text-[#C6A15B] font-bold uppercase tracking-wider text-[10px]">
                      {notice.category}
                    </span>
                    {notice.priority === 'Urgent' && (
                      <span className="px-2 py-0.5 rounded bg-red-50 text-red-700 border border-red-200 font-bold text-[10px] uppercase">
                        Urgent
                      </span>
                    )}
                    <span className="font-mono text-slate-500">{notice.refNo}</span>
                    <span className="text-slate-400">•</span>
                    <span className="font-semibold text-slate-600">{notice.date}</span>
                  </div>
                  <h2 className="text-lg font-bold text-[#102544] flex items-start gap-2">
                    <Bell className="w-4 h-4 text-[#C6A15B] shrink-0 mt-1" />
                    <span>{notice.title}</span>
                  </h2>
                  <p className="text-sm text-slate-600">{notice.summary}</p>
                  <p className="text-xs text-slate-500">Issued by: {notice.issuedBy}</p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    triggerDocumentDownload(
                      `${notice.refNo.replace(/\//g, '-')}.html`,
                      notice.title,
                      `Reference No: ${notice.refNo}\nDate: ${notice.date}\nIssued By: ${notice.issuedBy}\nCategory: ${notice.category}\n\n${notice.summary}`
                    )
                  }
                  className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F3F6FA] hover:bg-[#102544] text-[#102544] hover:text-white border border-slate-200 text-xs font-bold transition-colors self-start md:self-center"
                >
                  <Download className="w-4 h-4" /> Download Circular
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
