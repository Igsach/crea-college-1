import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, MapPin } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { NEWS_AND_EVENTS } from '../data/newsNoticesDownloadsData';
import { usePageSEO } from '../utils/seo';

export function NewsEventsPage() {
  usePageSEO(
    'Events & News',
    'Latest campus news, research spotlights, convocations, national hackathons, and academic symposia at Crea College.'
  );

  const [typeFilter, setTypeFilter] = useState('All');
  const types = ['All', 'News', 'Event', 'Research Spotlight', 'Achievement'];

  const items =
    typeFilter === 'All'
      ? NEWS_AND_EVENTS
      : NEWS_AND_EVENTS.filter((n) => n.type === typeFilter);

  return (
    <div>
      <PageHeader
        eyebrow="Campus Chronicles"
        title="Events & Institutional News"
        description="Stay informed on academic convocations, national hackathons, sponsored research breakthroughs, and student achievements across Crea College."
        breadcrumbs={[{ label: 'Events & News' }]}
        image="/images/auditorium.jpg"
      />

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-10 pb-6 border-b border-slate-200">
            {types.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors ${
                  typeFilter === t
                    ? 'bg-[#102544] text-[#C6A15B]'
                    : 'bg-[#F3F6FA] text-[#253247] hover:bg-slate-200'
                }`}
              >
                {t === 'All' ? 'All Updates' : t}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {items.map((item) => (
              <Link
                key={item.slug}
                to={`/news-events/${item.slug}`}
                className="group rounded-2xl border border-slate-200 overflow-hidden bg-white hover:border-[#234F85] hover:shadow-lg transition-all flex flex-col"
              >
                <div className="h-48 relative overflow-hidden bg-[#102544]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#102544]/95 text-[#C6A15B] text-[10px] font-bold uppercase tracking-wider">
                    {item.type}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                      <Calendar className="w-3.5 h-3.5 text-[#234F85]" />
                      <span>{item.date}</span>
                      <span>•</span>
                      <span className="truncate">{item.department}</span>
                    </div>
                    <h2 className="text-lg font-bold text-[#102544] group-hover:text-[#234F85] leading-snug">
                      {item.title}
                    </h2>
                    <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">{item.summary}</p>
                    {item.venue && (
                      <div className="mt-3 flex items-center gap-1.5 text-xs text-[#234F85] font-medium">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{item.venue}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#234F85]">
                    <span>Read Full Article</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
