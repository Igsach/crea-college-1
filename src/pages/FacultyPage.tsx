import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Mail, MapPin, BookOpen, X } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { FACULTY_DIRECTORY, type FacultyMember } from '../data/facultyData';
import { DEPARTMENTS } from '../data/departmentsData';
import { usePageSEO } from '../utils/seo';

export function FacultyPage() {
  usePageSEO(
    'Faculty Directory',
    'Browse Crea College’s distinguished professors, Heads of Departments, and research mentors across all seven academic departments.'
  );

  const [deptFilter, setDeptFilter] = useState('All');
  const [roleFilter, setRoleFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [selectedFaculty, setSelectedFaculty] = useState<FacultyMember | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FACULTY_DIRECTORY.filter((f) => {
      const matchDept = deptFilter === 'All' || f.departmentSlug === deptFilter;
      const matchRole =
        roleFilter === 'All' ||
        (roleFilter === 'HOD' && f.isHod) ||
        (roleFilter === 'Professor' && f.designation.includes('Professor') && !f.designation.includes('Associate') && !f.designation.includes('Assistant')) ||
        (roleFilter === 'Associate' && f.designation.includes('Associate')) ||
        (roleFilter === 'Assistant' && f.designation.includes('Assistant'));
      const matchQuery =
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.departmentName.toLowerCase().includes(q) ||
        f.specialization.some((s) => s.toLowerCase().includes(q)) ||
        f.qualification.toLowerCase().includes(q);
      return matchDept && matchRole && matchQuery;
    });
  }, [deptFilter, roleFilter, query]);

  return (
    <div>
      <PageHeader
        eyebrow="Scholars & Mentors"
        title="Faculty Directory"
        description="Meet Crea College’s academic leaders, funded principal investigators, and student mentors across Engineering, Management, and Sciences."
        breadcrumbs={[{ label: 'Academics', to: '/academics' }, { label: 'Faculty Directory' }]}
      />

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Controls */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#F3F6FA] border border-slate-200 mb-10 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by faculty name, IIT/PhD, or research area..."
                aria-label="Search faculty"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#102544] focus:outline-none focus:border-[#234F85]"
              />
            </div>

            <div className="md:col-span-4">
              <select
                value={deptFilter}
                onChange={(e) => setDeptFilter(e.target.value)}
                aria-label="Filter faculty by department"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#102544] focus:outline-none focus:border-[#234F85]"
              >
                <option value="All">All Seven Departments</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                aria-label="Filter faculty by designation"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#102544] focus:outline-none focus:border-[#234F85]"
              >
                <option value="All">All Designations</option>
                <option value="HOD">Heads of Departments</option>
                <option value="Professor">Professors</option>
                <option value="Associate">Associate Professors</option>
                <option value="Assistant">Assistant Professors</option>
              </select>
            </div>
          </div>

          <div className="mb-6 text-xs font-semibold text-slate-500">
            Showing <span className="text-[#102544] font-bold">{filtered.length}</span> faculty profiles
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((member) => (
              <article
                key={member.id}
                className="rounded-xl border border-slate-200 bg-white p-6 hover:border-[#234F85] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-13 h-13 rounded-xl bg-[#102544] text-[#C6A15B] font-extrabold text-base flex items-center justify-center shrink-0">
                      {member.initials}
                    </div>
                    <div className="min-w-0">
                      {member.isHod && (
                        <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#C6A15B]/20 text-[#102544] mb-1">
                          Head of Department
                        </span>
                      )}
                      <h2 className="text-lg font-bold text-[#102544] leading-snug">{member.name}</h2>
                      <p className="text-xs font-semibold text-[#234F85]">{member.designation}</p>
                      <Link
                        to={`/departments/${member.departmentSlug}`}
                        className="text-xs text-slate-500 hover:underline"
                      >
                        {member.departmentName}
                      </Link>
                    </div>
                  </div>

                  <p className="text-xs font-semibold text-slate-600 mb-2">{member.qualification}</p>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{member.bio}</p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {member.specialization.map((spec) => (
                      <span key={spec} className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#F3F6FA] text-[#102544]">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <BookOpen className="w-3.5 h-3.5 text-[#234F85]" /> {member.publications} Papers
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedFaculty(member)}
                    className="font-bold text-[#234F85] hover:text-[#102544]"
                  >
                    View Profile →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty Profile Detail Modal */}
      {selectedFaculty && (
        <div
          className="fixed inset-0 z-50 bg-[#102544]/65 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedFaculty(null)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-[#102544] text-[#C6A15B] font-extrabold text-xl flex items-center justify-center">
                  {selectedFaculty.initials}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#102544]">{selectedFaculty.name}</h3>
                  <p className="text-sm font-semibold text-[#234F85]">{selectedFaculty.designation}</p>
                  <p className="text-xs text-slate-500">{selectedFaculty.departmentName}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedFaculty(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-sm text-[#253247]">
              <div className="p-4 rounded-xl bg-[#F3F6FA] space-y-1.5">
                <div><strong className="text-[#102544]">Qualifications:</strong> {selectedFaculty.qualification}</div>
                <div><strong className="text-[#102544]">Experience:</strong> {selectedFaculty.experienceYears} Years Teaching & Research</div>
                <div><strong className="text-[#102544]">Indexed Publications:</strong> {selectedFaculty.publications} Peer-Reviewed Papers</div>
              </div>
              <p className="leading-relaxed">{selectedFaculty.bio}</p>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Research Specializations</div>
                <div className="flex flex-wrap gap-2">
                  {selectedFaculty.specialization.map((s) => (
                    <span key={s} className="text-xs font-semibold px-2.5 py-1 rounded bg-[#F3F6FA] text-[#102544]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row gap-3 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-[#234F85]" /> {selectedFaculty.email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#234F85]" /> {selectedFaculty.office}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
