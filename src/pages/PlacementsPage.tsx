import { Info, Briefcase, Award, TrendingUp, Quote, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { RecruiterLogos } from '../components/RecruiterLogos';
import {
  BRANCH_PLACEMENT_STATS,
  PLACEMENT_HIGHLIGHTS,
  PLACEMENT_PROCESS_STEPS,
  PLACEMENT_STORIES,
  TRAINING_MODULES,
} from '../data/admissionsAndPlacementsData';
import { usePageSEO } from '../utils/seo';

export function PlacementsPage() {
  usePageSEO(
    'Placements & Career Development',
    'Crea College Training & Placement Cell: demonstration placement metrics, average and highest packages, recruiting partners, internships, and placement stories.'
  );

  return (
    <div>
      <PageHeader
        eyebrow="Training & Placement Cell"
        title="Placements & Career Outcomes"
        description="Bridging academic mastery with global engineering, semiconductor, consulting, and enterprise leadership careers."
        breadcrumbs={[{ label: 'Placements' }]}
        image="/images/computer-lab.jpg"
      />

      {/* Explicit Demo Data Disclosure Banner */}
      <div className="bg-[#FFFBEB] border-b border-[#FDE68A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-3 text-xs sm:text-sm text-[#78350F]">
          <Info className="w-4 h-4 shrink-0 text-[#B45309]" aria-hidden="true" />
          <span>
            <strong>Demonstration Notice:</strong> All placement packages, percentages, recruiter brands, and student career stories on this page are fictional <strong>Demo Data</strong> created to illustrate an institutional placement portal.
          </span>
        </div>
      </div>

      {/* 1. Key Placement Statistics */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-1">
              Class of 2026 Overview (Demo Data)
            </p>
            <h2 className="text-3xl font-bold text-[#102544]">Placement Highlights & Metrics</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
            {PLACEMENT_HIGHLIGHTS.map((stat) => (
              <div key={stat.label} className="p-6 rounded-2xl bg-[#102544] text-white flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-300">{stat.label}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/10 text-[#C6A15B]">DEMO</span>
                </div>
                <div className="text-4xl font-extrabold text-[#C6A15B] my-3">{stat.value}</div>
                <div className="text-xs text-slate-300">{stat.note}</div>
              </div>
            ))}
          </div>

          {/* Department-wise Breakdown Table */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-[#234F85]" />
              <h3 className="text-xl font-bold text-[#102544]">Department-Wise Placement Breakdown (Demo Data)</h3>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead className="bg-[#102544] text-white text-xs uppercase tracking-wider">
                  <tr>
                    <th className="py-3.5 px-5">Academic Department</th>
                    <th className="py-3.5 px-5">Placement % (Demo)</th>
                    <th className="py-3.5 px-5">Average Package (Demo)</th>
                    <th className="py-3.5 px-5">Highest Package (Demo)</th>
                    <th className="py-3.5 px-5">Total Offers (Demo)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {BRANCH_PLACEMENT_STATS.map((row) => (
                    <tr key={row.department} className="hover:bg-[#F3F6FA]">
                      <td className="py-3.5 px-5 font-bold text-[#102544]">{row.department}</td>
                      <td className="py-3.5 px-5 font-semibold text-[#234F85]">{row.placedPct}</td>
                      <td className="py-3.5 px-5 text-slate-700">{row.avgPackage}</td>
                      <td className="py-3.5 px-5 font-bold text-[#102544]">{row.highestPackage}</td>
                      <td className="py-3.5 px-5 text-slate-600">{row.offers}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Recruiting Companies */}
      <section className="py-14 bg-[#F3F6FA] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-1">
                Campus Recruiters (Demo Assets)
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#102544]">
                Featured Recruiting Organizations
              </h2>
            </div>
            <span className="text-xs font-semibold text-slate-600">
              185+ Visiting Companies Across Core, Tech & Advisory (Demo)
            </span>
          </div>
          <RecruiterLogos />
        </div>
      </section>

      {/* 3. Placement Process, Training & Internships */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-1">Structured Timeline</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#102544] mb-8">Campus Placement Process</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {PLACEMENT_PROCESS_STEPS.map((step) => (
                <div key={step.phase} className="p-6 rounded-xl bg-[#F3F6FA] border border-slate-200">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#C6A15B] mb-2">
                    {step.phase}
                  </div>
                  <h3 className="text-base font-bold text-[#102544] mb-2">{step.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-[#234F85]" />
                <h2 className="text-2xl font-bold text-[#102544]">Training & Career Development Tracks</h2>
              </div>
              <div className="space-y-4">
                {TRAINING_MODULES.map((mod) => (
                  <div key={mod.title} className="p-5 rounded-xl border border-slate-200 bg-white">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h3 className="text-base font-bold text-[#102544]">{mod.title}</h3>
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-[#102544] text-[#C6A15B]">
                        {mod.hours}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600">{mod.topics}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#102544] text-white rounded-2xl p-7">
              <div className="flex items-center gap-2 text-[#C6A15B] text-xs font-bold uppercase tracking-wider mb-2">
                <Briefcase className="w-4 h-4" /> Industry Immersions
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Internship & Co-Op Opportunities</h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                All undergraduate engineering and management scholars complete a mandatory summer internship (8–12 weeks) followed by an optional 6-month Senior Industry Co-Op.
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                  410+ Paid Summer Internships secured annually (Demo)
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                  38% of interns convert to Pre-Placement Offers (Demo)
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                  Research internships supported at IITs, IISc, and partner overseas labs
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Student Placement Stories */}
      <section className="py-14 bg-[#F3F6FA] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-1">
              Graduating Voices (Demo Profiles)
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#102544]">Student Placement Stories</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PLACEMENT_STORIES.map((story) => (
              <div key={story.name} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-full bg-[#102544] text-[#C6A15B] font-extrabold flex items-center justify-center">
                      {story.initials}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#102544]">{story.name}</h3>
                      <p className="text-xs text-slate-500">{story.batch}</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-lg bg-[#F3F6FA] border border-slate-200 text-xs font-extrabold text-[#234F85]">
                    {story.package}
                  </span>
                </div>
                <p className="text-xs font-bold text-[#102544] mb-3">
                  {story.role} • {story.company}
                </p>
                <blockquote className="text-sm text-slate-600 italic leading-relaxed flex gap-2">
                  <Quote className="w-4 h-4 text-[#C6A15B] shrink-0 mt-1" />
                  <span>“{story.quote}”</span>
                </blockquote>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
