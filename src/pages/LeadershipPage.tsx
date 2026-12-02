import { Quote, Shield, BookOpen, Building } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { LEADERSHIP_MEMBERS } from '../data/siteData';
import { usePageSEO } from '../utils/seo';

export function LeadershipPage() {
  usePageSEO(
    'Leadership & Governance',
    'Meet Crea College’s academic leadership: Chancellor, Principal, Deans of Academics, Research, Student Affairs, and Registrar.'
  );

  const governanceBodies = [
    {
      icon: Shield,
      title: 'Board of Governors',
      description:
        'Comprises eminent industrialists, academic nominees from IITs/UGC, educational trust trustees, and senior faculty representatives overseeing institutional strategy and fiduciary stewardship.',
    },
    {
      icon: BookOpen,
      title: 'Academic Council',
      description:
        'Chaired by the Principal alongside all Heads of Departments and external industry/university experts, governing curriculum updates, Honors/Minor frameworks, and academic regulations.',
    },
    {
      icon: Building,
      title: 'Internal Quality Assurance Cell (IQAC)',
      description:
        'Conducts annual academic audits, outcome-based education (OBE) reviews, faculty development benchmarks, and NAAC/NBA accreditation compliance.',
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Governance & Administration"
        title="Institutional Leadership"
        description="Guided by accomplished scholars, researchers, and academic administrators committed to transparent governance and student-centered excellence."
        breadcrumbs={[{ label: 'About', to: '/about' }, { label: 'Leadership' }]}
      />

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {LEADERSHIP_MEMBERS.map((leader) => (
              <article
                key={leader.id}
                className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-8 shadow-xs hover:border-[#234F85] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-16 h-16 rounded-xl bg-[#102544] text-[#C6A15B] font-extrabold text-xl flex items-center justify-center shrink-0">
                      {leader.initials}
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#C6A15B]">
                        {leader.tenure}
                      </span>
                      <h2 className="text-xl font-bold text-[#102544]">{leader.name}</h2>
                      <p className="text-sm font-semibold text-[#234F85]">{leader.role}</p>
                      <p className="text-xs text-slate-500 mt-1">{leader.credentials}</p>
                    </div>
                  </div>

                  <blockquote className="relative p-4 rounded-xl bg-[#F3F6FA] border-l-4 border-[#C6A15B] text-sm text-[#253247] leading-relaxed italic">
                    <Quote className="w-4 h-4 text-[#C6A15B] mb-1" aria-hidden="true" />
                    “{leader.message}”
                  </blockquote>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Key Governance Portfolios
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {leader.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="text-xs font-semibold px-2.5 py-1 rounded bg-[#F3F6FA] text-[#102544]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F3F6FA] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-2">Statutory Bodies</p>
            <h2 className="text-3xl font-bold text-[#102544]">Academic & Administrative Governance</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {governanceBodies.map((body) => (
              <div key={body.title} className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="p-3 rounded-lg bg-[#102544] text-[#C6A15B] inline-block mb-4">
                  <body.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#102544] mb-2">{body.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{body.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
