import { Link } from 'react-router-dom';
import { ArrowRight, Users, FlaskConical, BookOpen } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { DEPARTMENTS } from '../data/departmentsData';
import { usePageSEO } from '../utils/seo';

export function DepartmentsPage() {
  usePageSEO(
    'Academic Departments',
    'Explore all seven academic departments at Crea College: Computer Engineering, IT, Mechanical, Civil, Electronics & Telecommunication, Management Studies, and Science & Humanities.'
  );

  return (
    <div>
      <PageHeader
        eyebrow="Schools & Academic Units"
        title="Academic Departments"
        description="Seven specialized departments offering undergraduate, postgraduate, and doctoral education supported by 48 dedicated laboratories and active funded research groups."
        breadcrumbs={[{ label: 'Academics', to: '/academics' }, { label: 'Departments' }]}
        image="/images/computer-lab.jpg"
      />

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {DEPARTMENTS.map((dept) => (
              <article
                key={dept.slug}
                className="group rounded-2xl border border-slate-200 overflow-hidden bg-white hover:border-[#234F85] hover:shadow-lg transition-all flex flex-col"
              >
                <div className="h-52 relative overflow-hidden bg-[#102544]">
                  <img
                    src={dept.image}
                    alt={`${dept.name} at Crea College`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102544]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C6A15B]">
                        {dept.school}
                      </span>
                      <h2 className="text-2xl font-bold text-white">{dept.name}</h2>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-white/15 backdrop-blur-xs text-white text-xs font-bold">
                      {dept.code}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-sm font-semibold text-[#234F85] mb-2">{dept.tagline}</p>
                    <p className="text-sm text-slate-600 leading-relaxed">{dept.overview}</p>

                    <div className="mt-5 grid grid-cols-3 gap-3 p-3.5 rounded-xl bg-[#F3F6FA] border border-slate-200/80 text-center">
                      <div>
                        <div className="flex items-center justify-center gap-1 text-base font-extrabold text-[#102544]">
                          <Users className="w-4 h-4 text-[#234F85]" /> {dept.stats.facultyCount}
                        </div>
                        <div className="text-[11px] text-slate-500">Faculty</div>
                      </div>
                      <div>
                        <div className="flex items-center justify-center gap-1 text-base font-extrabold text-[#102544]">
                          <FlaskConical className="w-4 h-4 text-[#C6A15B]" /> {dept.stats.labsCount}
                        </div>
                        <div className="text-[11px] text-slate-500">Specialized Labs</div>
                      </div>
                      <div>
                        <div className="flex items-center justify-center gap-1 text-base font-extrabold text-[#102544]">
                          <BookOpen className="w-4 h-4 text-[#234F85]" /> {dept.programsOffered.length}
                        </div>
                        <div className="text-[11px] text-slate-500">Programs</div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <div className="text-xs text-slate-500">
                      HOD: <span className="font-semibold text-[#102544]">{dept.hod.name}</span>
                    </div>
                    <Link
                      to={`/departments/${dept.slug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#102544] hover:bg-[#234F85] text-white text-xs font-bold transition-colors shrink-0"
                    >
                      View Department <ArrowRight className="w-3.5 h-3.5 text-[#C6A15B]" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
