import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, ArrowRight, CheckCircle2, Clock, Users, Award } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ACADEMIC_PROGRAMS } from '../data/programsData';
import { DEPARTMENTS } from '../data/departmentsData';
import { usePageSEO } from '../utils/seo';

export function ProgramsPage() {
  usePageSEO(
    'Courses & Programs',
    'Browse and filter Crea College’s B.Tech, BBA (Honors), M.Tech, MBA, M.Sc., and Ph.D. programs across seven departments.'
  );

  const [searchParams] = useSearchParams();
  const initialLevel = searchParams.get('level') || 'All';

  const [selectedLevel, setSelectedLevel] = useState<string>(initialLevel);
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredPrograms = useMemo(() => {
    return ACADEMIC_PROGRAMS.filter((prog) => {
      const matchesLevel = selectedLevel === 'All' || prog.level === selectedLevel;
      const matchesDept = selectedDept === 'All' || prog.departmentSlug === selectedDept;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        prog.title.toLowerCase().includes(q) ||
        prog.departmentName.toLowerCase().includes(q) ||
        prog.degree.toLowerCase().includes(q) ||
        prog.careers.some((c) => c.toLowerCase().includes(q));
      return matchesLevel && matchesDept && matchesQuery;
    });
  }, [selectedLevel, selectedDept, searchQuery]);

  const levels = ['All', 'Undergraduate', 'Postgraduate', 'Doctoral'];

  return (
    <div>
      <PageHeader
        eyebrow="Academic Catalog 2027–28"
        title="Courses & Programs"
        description="Filter across undergraduate, postgraduate, and doctoral degree programs designed for deep disciplinary mastery and interdisciplinary flexibility."
        breadcrumbs={[{ label: 'Academics', to: '/academics' }, { label: 'Courses & Programs' }]}
      />

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Filters Bar */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#F3F6FA] border border-slate-200 mb-10 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-5 relative">
                <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by program name, degree, or career track..."
                  aria-label="Search programs"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#102544] focus:outline-none focus:border-[#234F85]"
                />
              </div>

              <div className="md:col-span-4">
                <select
                  value={selectedDept}
                  onChange={(e) => setSelectedDept(e.target.value)}
                  aria-label="Filter by department"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#102544] focus:outline-none focus:border-[#234F85]"
                >
                  <option value="All">All Departments</option>
                  {DEPARTMENTS.map((d) => (
                    <option key={d.slug} value={d.slug}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-3 text-right text-xs font-semibold text-slate-600">
                Showing <span className="text-[#102544] font-bold">{filteredPrograms.length}</span> of {ACADEMIC_PROGRAMS.length} programs
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {levels.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSelectedLevel(lvl)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
                    selectedLevel === lvl
                      ? 'bg-[#102544] text-[#C6A15B]'
                      : 'bg-white text-[#253247] border border-slate-200 hover:border-[#234F85]'
                  }`}
                >
                  {lvl === 'All' ? 'All Degree Levels' : lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Program Cards */}
          {filteredPrograms.length === 0 ? (
            <div className="p-12 rounded-2xl border border-dashed border-slate-300 text-center">
              <p className="text-base font-bold text-[#102544]">No matching programs found.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedLevel('All');
                  setSelectedDept('All');
                  setSearchQuery('');
                }}
                className="mt-3 text-sm font-bold text-[#234F85] hover:underline"
              >
                Reset all course filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredPrograms.map((prog) => (
                <article
                  key={prog.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 hover:border-[#234F85] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-1 rounded bg-[#102544] text-[#C6A15B] text-[11px] font-bold uppercase tracking-wider">
                        {prog.level} • {prog.code}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#234F85]">
                        <Award className="w-3.5 h-3.5" /> {prog.accreditation}
                      </span>
                    </div>

                    <h2 className="text-xl font-bold text-[#102544]">{prog.title}</h2>
                    <Link
                      to={`/departments/${prog.departmentSlug}`}
                      className="text-xs font-semibold text-[#234F85] hover:underline mt-1 inline-block"
                    >
                      Department: {prog.departmentName}
                    </Link>

                    <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-600 bg-[#F3F6FA] p-3.5 rounded-xl">
                      <span className="inline-flex items-center gap-1.5 font-semibold">
                        <Clock className="w-3.5 h-3.5 text-[#234F85]" /> {prog.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-semibold">
                        <Users className="w-3.5 h-3.5 text-[#234F85]" /> {prog.intake}
                      </span>
                    </div>

                    <div className="mt-4">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                        Eligibility Criteria
                      </div>
                      <p className="text-xs sm:text-sm text-[#253247]">{prog.eligibility}</p>
                    </div>

                    <div className="mt-4">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        Curriculum Highlights
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-600">
                        {prog.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#C6A15B] shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {prog.careers.map((c) => (
                        <span key={c} className="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
                          {c}
                        </span>
                      ))}
                    </div>
                    <Link
                      to="/admissions"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#102544] hover:text-[#234F85] shrink-0"
                    >
                      Apply for {prog.code} <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
