import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, MapPin, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CAMPUS_FACILITIES } from '../data/campusAndStudentData';
import { usePageSEO } from '../utils/seo';

export function CampusPage() {
  usePageSEO(
    'Campus & Infrastructure',
    'Tour Crea College’s 42-acre campus: Central Library, Computer Labs, Innovation Centre, Sports Complex, Cafeteria, Auditorium, Hostels, Transportation & Clubs.'
  );

  const [category, setCategory] = useState<string>('All');
  const categories = ['All', 'Academic', 'Research', 'Residential & Dining', 'Athletics & Arts'];

  const visibleFacilities =
    category === 'All'
      ? CAMPUS_FACILITIES
      : CAMPUS_FACILITIES.filter((f) => f.category === category);

  return (
    <div>
      <PageHeader
        eyebrow="42-Acre Residential Knowledge Campus"
        title="Campus & Infrastructure"
        description="Designed around landscaped quadrangles, sunlit academic atriums, 24/7 research makerspaces, residential scholar halls, and athletic grounds."
        breadcrumbs={[{ label: 'Campus & Infrastructure' }]}
        image="/images/hero-campus.jpg"
      />

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-200">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors ${
                    category === cat
                      ? 'bg-[#102544] text-[#C6A15B]'
                      : 'bg-[#F3F6FA] text-[#253247] hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#234F85] hover:underline"
            >
              <MapPin className="w-4 h-4" /> Book a Guided Campus Tour
            </Link>
          </div>

          {/* Facility Showcase Cards */}
          <div className="space-y-8">
            {visibleFacilities.map((fac, idx) => (
              <article
                key={fac.id}
                className="rounded-2xl border border-slate-200 overflow-hidden bg-white grid grid-cols-1 lg:grid-cols-12 shadow-xs"
              >
                <div className={`lg:col-span-5 h-64 lg:h-auto relative ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <img
                    src={fac.image}
                    alt={fac.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded bg-[#102544]/90 text-[#C6A15B] text-[11px] font-bold uppercase tracking-wider">
                    {fac.category}
                  </span>
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-[#102544]">{fac.name}</h2>
                    <div className="mt-2 flex flex-wrap gap-4 text-xs font-semibold text-[#234F85]">
                      <span>{fac.areaOrCapacity}</span>
                      <span className="inline-flex items-center gap-1 text-slate-600">
                        <Clock className="w-3.5 h-3.5 text-[#C6A15B]" /> {fac.timings}
                      </span>
                    </div>
                    <p className="mt-4 text-sm sm:text-base text-[#253247] leading-relaxed">{fac.summary}</p>
                    <ul className="mt-5 space-y-2 text-sm text-slate-600">
                      {fac.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 p-8 rounded-2xl bg-[#F3F6FA] border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-[#102544]">Discover Student Clubs & Campus Culture</h3>
              <p className="text-sm text-slate-600 mt-1">
                Explore 34 student-run societies, performing arts ensembles, and athletic championships.
              </p>
            </div>
            <Link
              to="/student-life"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#102544] text-white text-sm font-bold hover:bg-[#234F85] shrink-0"
            >
              Student Life <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
