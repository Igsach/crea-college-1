import { Link } from 'react-router-dom';
import { FlaskConical, Lightbulb, FileCheck2, ArrowRight, Award } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { RESEARCH_CENTERS } from '../data/campusAndStudentData';
import { DEPARTMENTS } from '../data/departmentsData';
import { usePageSEO } from '../utils/seo';

export function ResearchPage() {
  usePageSEO(
    'Research & Innovation',
    'Explore Crea College’s Centers of Excellence, sponsored R&D grants, patent facilitation cell, and Crea Venture Studio incubation ecosystem.'
  );

  const allProjects = DEPARTMENTS.flatMap((d) =>
    d.projects.map((p) => ({ ...p, departmentName: d.name, departmentSlug: d.slug }))
  );

  const metrics = [
    { value: '₹7.0+ Cr', label: 'Active Sponsored R&D Grants' },
    { value: '1,800+', label: 'Scopus / IEEE / Springer Publications' },
    { value: '32', label: 'Patents Filed & Granted' },
    { value: '12', label: 'Incubated Student Startups' },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Scholarship & Discovery"
        title="Research & Innovation"
        description="Driving translational research across Trustworthy AI, Neuromorphic Silicon, Clean Mobility, and Climate-Resilient Infrastructure."
        breadcrumbs={[{ label: 'Research & Innovation' }]}
        image="/images/innovation-centre.jpg"
      />

      {/* Metrics Bar */}
      <section className="py-10 bg-[#F3F6FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((m) => (
            <div key={m.label} className="bg-white p-5 rounded-xl border border-slate-200">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#102544]">{m.value}</div>
              <div className="text-xs font-semibold text-[#234F85] mt-1">{m.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Centers of Excellence */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-1">Multidisciplinary Hubs</p>
            <h2 className="text-3xl font-bold text-[#102544]">Centers of Excellence</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {RESEARCH_CENTERS.map((center) => (
              <div key={center.name} className="p-7 rounded-2xl border border-slate-200 bg-[#F3F6FA] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="p-2.5 rounded-lg bg-[#102544] text-[#C6A15B]">
                      <FlaskConical className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold px-3 py-1 rounded bg-white border border-slate-200 text-[#102544]">
                      {center.funding}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#102544] mb-1">{center.name}</h3>
                  <p className="text-xs font-bold text-[#234F85] mb-3">Host: {center.leadDepartment}</p>
                  <p className="text-sm text-[#253247] leading-relaxed mb-2">{center.focus}</p>
                  <p className="text-xs text-slate-600">{center.summary}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5 text-[#102544]">
                    <FileCheck2 className="w-4 h-4 text-[#C6A15B]" /> {center.patents} Patents Filed / Granted
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Funded Research Projects Registry */}
          <div className="mb-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-1">Sponsored Grants</p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#102544]">Active & Completed Funded Projects</h2>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left border-collapse min-w-[740px]">
                <thead className="bg-[#102544] text-white text-xs uppercase tracking-wider">
                  <tr>
                    <th className="py-3.5 px-5">Project Title</th>
                    <th className="py-3.5 px-5">Department</th>
                    <th className="py-3.5 px-5">Funding Agency</th>
                    <th className="py-3.5 px-5">Grant Value</th>
                    <th className="py-3.5 px-5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {allProjects.map((proj) => (
                    <tr key={proj.title} className="hover:bg-[#F3F6FA]">
                      <td className="py-3.5 px-5 font-bold text-[#102544] max-w-md">
                        {proj.title}
                        <div className="text-xs font-normal text-slate-500 mt-0.5">PI: {proj.lead}</div>
                      </td>
                      <td className="py-3.5 px-5">
                        <Link to={`/departments/${proj.departmentSlug}`} className="text-xs font-semibold text-[#234F85] hover:underline">
                          {proj.departmentName}
                        </Link>
                      </td>
                      <td className="py-3.5 px-5 text-xs text-slate-700">{proj.agency}</td>
                      <td className="py-3.5 px-5 font-bold text-[#102544]">{proj.grant}</td>
                      <td className="py-3.5 px-5">
                        <span
                          className={`text-xs font-bold px-2.5 py-0.5 rounded ${
                            proj.status === 'Ongoing'
                              ? 'bg-[#102544] text-[#C6A15B]'
                              : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          }`}
                        >
                          {proj.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Crea Venture Studio & IP Support */}
          <div className="rounded-2xl bg-[#102544] text-white p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C6A15B] mb-2">
                <Lightbulb className="w-4 h-4" /> Crea Venture Studio & IP Cell
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                From Laboratory Prototypes to Venture-Backed Startups
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Students and faculty receive full legal & filing support from the Crea IP Facilitation Cell, alongside ₹1.5 Lakh undergraduate Proof-of-Concept micro-grants and workspace inside our 18,500 sq. ft. Innovation Centre.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <Link
                to="/downloads"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#C6A15B] text-[#102544] text-sm font-extrabold"
              >
                <Award className="w-4 h-4" /> Seed Grant Guidelines
              </Link>
              <Link
                to="/campus"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold"
              >
                Tour Innovation Centre <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
