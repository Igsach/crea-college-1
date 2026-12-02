import { useMemo, useState } from 'react';
import { Download, FileText, Search } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { DOWNLOAD_RESOURCES } from '../data/newsNoticesDownloadsData';
import { triggerDocumentDownload } from '../utils/downloadHelper';
import { usePageSEO } from '../utils/seo';

export function DownloadsPage() {
  usePageSEO(
    'Downloads & Official Documents',
    'Download Crea College prospectus, academic calendars, B.Tech & MBA syllabi, fee schedules, hostel forms, and research guidelines.'
  );

  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const categories = [
    'All',
    'Prospectus & Brochures',
    'Academic Calendars',
    'Syllabi & Curriculum',
    'Forms & Affidavits',
  ];

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DOWNLOAD_RESOURCES.filter((d) => {
      const matchCat = category === 'All' || d.category === category;
      const matchQ =
        !q || d.title.toLowerCase().includes(q) || d.description.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [category, query]);

  return (
    <div>
      <PageHeader
        eyebrow="Digital Document Repository"
        title="Downloads, Prospectus & Forms"
        description="Access official institutional brochures, academic calendars, autonomous curriculum booklets, fee policies, and student forms."
        breadcrumbs={[{ label: 'Downloads' }]}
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

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search documents..."
                aria-label="Search downloads"
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 bg-white text-sm text-[#102544] focus:outline-none focus:border-[#234F85]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {items.map((doc) => (
              <div
                key={doc.id}
                className="rounded-xl border border-slate-200 bg-white p-6 hover:border-[#234F85] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#234F85]">
                      <FileText className="w-4 h-4 text-[#C6A15B]" /> {doc.category}
                    </span>
                    <span className="text-xs text-slate-500">Updated: {doc.updated}</span>
                  </div>
                  <h2 className="text-lg font-bold text-[#102544]">{doc.title}</h2>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{doc.description}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-slate-500">
                    {doc.fileType} • {doc.fileSize}
                  </span>
                  <button
                    type="button"
                    onClick={() => triggerDocumentDownload(`${doc.id}.html`, doc.title, doc.documentBody)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#102544] hover:bg-[#234F85] text-white text-xs font-bold transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-[#C6A15B]" /> Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
