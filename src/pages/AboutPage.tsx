import { Link } from 'react-router-dom';
import { Award, CheckCircle2, Compass, ShieldCheck, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ACCREDITATION_MILESTONES, INSTITUTIONAL_STATS, INSTITUTION_INFO } from '../data/siteData';
import { usePageSEO } from '../utils/seo';

export function AboutPage() {
  usePageSEO(
    'About the College',
    'Learn about Crea College’s founding heritage (1998), NAAC A+ accreditation, UGC autonomous status, vision, mission, and institutional milestones.'
  );

  return (
    <div>
      <PageHeader
        eyebrow="Institutional Profile"
        title="About Crea College"
        description="Founded in 1998 as an engineering and scholarly community, Crea College is today an autonomous, NAAC A+ accredited institution recognized for academic rigor and translational research."
        breadcrumbs={[{ label: 'About the College' }]}
        image="/images/hero-campus.jpg"
      />

      {/* Narrative & Vision/Mission */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B]">Our Heritage & Purpose</p>
              <h2 className="text-3xl font-bold text-[#102544]">
                Educating Engineers, Scientists, and Leaders of Conscience Since 1998
              </h2>
              <p className="text-base text-[#253247] leading-relaxed">
                Crea College was established by the Crea Educational Trust with a singular conviction: regional and national industrial transformation depends on institutions that combine foundational scientific depth with practical engineering craft. Over 28 years, our 42-acre green campus has grown from three founding engineering departments into seven vibrant academic units spanning Computing, Core Engineering, Management Studies, and Foundational Sciences.
              </p>
              <p className="text-base text-[#253247] leading-relaxed">
                Granted Academic Autonomy by the University Grants Commission (UGC) in 2016 and accredited with NAAC A+ (CGPA 3.56/4.0) alongside NBA Tier-I accreditation for flagship programs, Crea College continuously updates its syllabi through joint academic-industry boards.
              </p>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-[#F3F6FA] border border-slate-200">
                  <div className="flex items-center gap-2 text-[#102544] font-bold mb-2">
                    <Compass className="w-5 h-5 text-[#C6A15B]" />
                    Institutional Vision
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    To be a globally respected center of higher learning that advances knowledge, nurtures ethical innovators, and creates equitable opportunities for society.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-[#F3F6FA] border border-slate-200">
                  <div className="flex items-center gap-2 text-[#102544] font-bold mb-2">
                    <ShieldCheck className="w-5 h-5 text-[#234F85]" />
                    Core Values
                  </div>
                  <ul className="space-y-1.5 text-sm text-slate-600">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#C6A15B]" /> Intellectual Integrity & Rigor</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#C6A15B]" /> Interdisciplinary Inquiry</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#C6A15B]" /> Civic & Environmental Stewardship</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                <img
                  src="/images/library.jpg"
                  alt="Vikram Sarabhai Central Library at Crea College"
                  className="w-full h-64 object-cover"
                />
                <div className="p-6 bg-[#102544] text-white">
                  <div className="flex items-center gap-2 text-[#C6A15B] text-xs font-bold uppercase tracking-wider mb-2">
                    <Award className="w-4 h-4" /> Statutory Recognition
                  </div>
                  <p className="text-sm font-semibold">{INSTITUTION_INFO.accreditation}</p>
                  <p className="text-xs text-slate-300 mt-1">{INSTITUTION_INFO.affiliation}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="py-14 bg-[#F3F6FA] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
            {INSTITUTIONAL_STATS.map((stat) => (
              <div key={stat.label} className="bg-white p-5 rounded-xl border border-slate-200">
                <div className="text-2xl font-extrabold text-[#102544]">{stat.value}</div>
                <div className="text-xs font-bold text-[#234F85] mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Historical Milestones */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-2">Institutional Timeline</p>
            <h2 className="text-3xl font-bold text-[#102544]">Key Milestones (1998 – Present)</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
            {ACCREDITATION_MILESTONES.map((m) => (
              <div key={m.year} className="p-6 rounded-xl bg-[#F3F6FA] border border-slate-200 relative">
                <div className="text-2xl font-extrabold text-[#C6A15B] mb-2">{m.year}</div>
                <h3 className="text-base font-bold text-[#102544] mb-2">{m.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{m.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 rounded-2xl bg-[#102544] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-white">Explore Our Governance & Academic Leadership</h3>
              <p className="text-sm text-slate-300 mt-1">
                Meet the Chancellor, Principal, Deans, and Academic Council guiding Crea College.
              </p>
            </div>
            <Link
              to="/leadership"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#C6A15B] text-[#102544] text-sm font-extrabold hover:bg-[#b5904b] transition-colors shrink-0"
            >
              Meet Leadership <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
