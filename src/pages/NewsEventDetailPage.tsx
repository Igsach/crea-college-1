import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, CheckCircle2, Clock, MapPin, User } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { NEWS_AND_EVENTS } from '../data/newsNoticesDownloadsData';
import { usePageSEO } from '../utils/seo';

export function NewsEventDetailPage() {
  const { slug } = useParams();
  const article = NEWS_AND_EVENTS.find((n) => n.slug === slug);

  usePageSEO(
    article ? article.title : 'Story Not Found',
    article ? article.summary : 'News or event detail at Crea College.'
  );

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl font-bold text-[#102544]">Article Not Found</h1>
        <p className="text-slate-600 mt-3">The requested news item or event could not be found.</p>
        <Link
          to="/news-events"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#102544] text-white text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Events & News
        </Link>
      </div>
    );
  }

  const related = NEWS_AND_EVENTS.filter((n) => n.slug !== article.slug).slice(0, 3);

  return (
    <div>
      <PageHeader
        eyebrow={`${article.type} • ${article.department}`}
        title={article.title}
        description={article.summary}
        breadcrumbs={[
          { label: 'Events & News', to: '/news-events' },
          { label: article.type },
        ]}
        image={article.image}
      />

      <section className="py-14 lg:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <article className="lg:col-span-8">
            <div className="rounded-2xl overflow-hidden border border-slate-200 mb-8">
              <img src={article.image} alt={article.title} className="w-full h-72 sm:h-96 object-cover" />
            </div>

            <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-600 pb-6 mb-6 border-b border-slate-200">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#234F85]" /> {article.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <User className="w-4 h-4 text-[#234F85]" /> {article.author}
              </span>
              {article.venue && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#C6A15B]" /> {article.venue}
                </span>
              )}
              {article.time && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#C6A15B]" /> {article.time}
                </span>
              )}
            </div>

            <div className="space-y-5 text-base text-[#253247] leading-relaxed">
              {article.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-8 p-6 rounded-2xl bg-[#F3F6FA] border border-slate-200">
              <h2 className="text-base font-bold text-[#102544] mb-3">Key Takeaways & Highlights</h2>
              <ul className="space-y-2 text-sm text-[#253247]">
                {article.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <Link
                to="/news-events"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#234F85] hover:text-[#102544]"
              >
                <ArrowLeft className="w-4 h-4" /> Back to All Events & News
              </Link>
            </div>
          </article>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-[#F3F6FA] p-6">
              <h2 className="text-lg font-bold text-[#102544] mb-4">More Campus Stories</h2>
              <div className="space-y-4">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    to={`/news-events/${r.slug}`}
                    className="block p-4 rounded-xl bg-white border border-slate-200 hover:border-[#234F85] transition-colors"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#C6A15B]">
                      {r.type} • {r.date}
                    </span>
                    <h3 className="text-sm font-bold text-[#102544] mt-1 leading-snug">{r.title}</h3>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
