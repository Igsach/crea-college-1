import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  Mail,
  MapPin,
  Quote,
  Sparkles,
  Users,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { DEPARTMENTS, getDepartmentBySlug } from '../data/departmentsData';
import { FACULTY_DIRECTORY } from '../data/facultyData';
import { usePageSEO } from '../utils/seo';

export function DepartmentDetailPage() {
  const { slug } = useParams();
  const department = getDepartmentBySlug(slug);

  usePageSEO(
    department ? `Department of ${department.name}` : 'Department Not Found',
    department
      ? `${department.name} at Crea College — Vision, mission, HOD message, faculty directory, programs, laboratories, and funded research.`
      : 'Requested department was not found.'
  );

  if (!department) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl font-bold text-[#102544]">Department Not Found</h1>
        <p className="text-slate-600 mt-3">
          The academic department you requested could not be located. Please browse our seven departments below.
        </p>
        <Link
          to="/departments"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#102544] text-white text-sm font-bold"
        >
          Back to All Departments
        </Link>
      </div>
    );
  }

  const deptFaculty = FACULTY_DIRECTORY.filter((f) => f.departmentSlug === department.slug);

  return (
    <div>
      <PageHeader
        eyebrow={`${department.school} • Est. ${department.established}`}
        title={`Department of ${department.name}`}
        description={department.tagline}
        breadcrumbs={[
          { label: 'Departments', to: '/departments' },
          { label: department.name },
        ]}
        image={department.image}
      />

      {/* Department Navigation Strip */}
      <div className="bg-[#F3F6FA] border-b border-slate-200 sticky top-[108px] z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 shrink-0 mr-2">
            Switch Dept:
          </span>
          {DEPARTMENTS.map((d) => (
            <Link
              key={d.slug}
              to={`/departments/${d.slug}`}
              className={`shrink-0 px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
                d.slug === department.slug
                  ? 'bg-[#102544] text-[#C6A15B]'
                  : 'bg-white text-[#253247] border border-slate-200 hover:border-[#234F85]'
              }`}
            >
              {d.shortName}
            </Link>
          ))}
        </div>
      </div>

      {/* 1. Overview, Vision & Mission */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-2">
                  Department Overview
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#102544] mb-3">
                  Scholarly Focus & Academic Ecosystem
                </h2>
                <p className="text-base text-[#253247] leading-relaxed">{department.overview}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="p-6 rounded-xl bg-[#F3F6FA] border border-slate-200">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#234F85] mb-2">
                    Department Vision
                  </h3>
                  <p className="text-sm text-[#253247] leading-relaxed">{department.vision}</p>
                </div>
                <div className="p-6 rounded-xl bg-[#F3F6FA] border border-slate-200">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#234F85] mb-2">
                    Department Mission
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#253247]">
                    {department.mission.map((m) => (
                      <li key={m} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Department Metrics + HOD Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-xl bg-[#102544] text-white">
                  <div className="text-2xl font-extrabold text-[#C6A15B]">{department.stats.facultyCount}</div>
                  <div className="text-xs text-slate-200 mt-0.5">Faculty ({department.stats.phdFaculty} Ph.D.)</div>
                </div>
                <div className="p-4 rounded-xl bg-[#102544] text-white">
                  <div className="text-2xl font-extrabold text-[#C6A15B]">{department.stats.labsCount}</div>
                  <div className="text-xs text-slate-200 mt-0.5">Specialized Laboratories</div>
                </div>
                <div className="p-4 rounded-xl bg-[#F3F6FA] border border-slate-200">
                  <div className="text-lg font-extrabold text-[#102544]">{department.stats.publications}</div>
                  <div className="text-xs text-slate-500 mt-0.5">Research Output</div>
                </div>
                <div className="p-4 rounded-xl bg-[#F3F6FA] border border-slate-200">
                  <div className="text-lg font-extrabold text-[#102544]">{department.stats.studentIntake}</div>
                  <div className="text-xs text-slate-500 mt-0.5">Annual Cohort Intake</div>
                </div>
              </div>

              {/* HOD Introduction */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C6A15B] mb-3">
                  Head of Department Introduction
                </p>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-[#102544] text-[#C6A15B] font-extrabold text-lg flex items-center justify-center shrink-0">
                    {department.hod.initials}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#102544]">{department.hod.name}</h3>
                    <p className="text-xs font-semibold text-[#234F85]">{department.hod.designation}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{department.hod.qualifications}</p>
                  </div>
                </div>
                <blockquote className="p-4 rounded-xl bg-[#F3F6FA] border-l-4 border-[#C6A15B] text-xs sm:text-sm text-[#253247] italic leading-relaxed">
                  <Quote className="w-4 h-4 text-[#C6A15B] mb-1" />
                  “{department.hod.message}”
                </blockquote>
                <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-4 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#234F85]" /> {department.hod.email}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#234F85]" /> {department.hod.office}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Academic Programs Offered */}
      <section className="py-14 bg-[#F3F6FA] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-1">Degree Tracks</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#102544]">Academic Programs Offered</h2>
            </div>
            <Link to="/admissions" className="text-sm font-bold text-[#234F85] hover:underline inline-flex items-center gap-1">
              Apply to {department.shortName} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {department.programsOffered.map((prog) => (
              <div key={prog.name} className="bg-white rounded-xl border border-slate-200 p-6 flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#102544] text-[#C6A15B] mb-2">
                    {prog.degree}
                  </span>
                  <h3 className="text-lg font-bold text-[#102544]">{prog.name}</h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Duration: <strong className="text-[#102544]">{prog.duration}</strong> • Annual Intake:{' '}
                    <strong className="text-[#102544]">{prog.intake}</strong>
                  </p>
                </div>
                <BookOpen className="w-5 h-5 text-[#234F85] shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Laboratory Facilities */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-1">Experimental Infrastructure</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#102544]">Laboratory Facilities</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {department.labs.map((lab) => (
              <div key={lab.name} className="rounded-xl border border-slate-200 bg-[#F3F6FA] p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <FlaskConical className="w-5 h-5 text-[#234F85]" />
                    <span className="text-[11px] font-bold text-[#102544] bg-white px-2.5 py-0.5 rounded border border-slate-200">
                      {lab.area} • {lab.capacity}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#102544] mb-2">{lab.name}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{lab.description}</p>
                </div>
                <div className="pt-3 border-t border-slate-200">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Key Equipment & Toolchains
                  </div>
                  <ul className="space-y-1 text-xs text-[#253247]">
                    {lab.equipment.map((eq) => (
                      <li key={eq} className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C6A15B]" />
                        {eq}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Faculty Members */}
      <section className="py-14 bg-[#F3F6FA] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-1">Academic Mentors</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#102544]">Faculty Members</h2>
            </div>
            <Link to="/faculty" className="text-sm font-bold text-[#234F85] hover:underline inline-flex items-center gap-1">
              Full Directory <Users className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {deptFaculty.map((f) => (
              <div key={f.id} className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="w-12 h-12 rounded-full bg-[#102544] text-[#C6A15B] font-bold flex items-center justify-center shrink-0">
                    {f.initials}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#102544]">{f.name}</h3>
                    <p className="text-xs font-semibold text-[#234F85]">{f.designation}</p>
                  </div>
                </div>
                <p className="text-xs text-slate-500 font-medium mb-2">{f.qualification}</p>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">{f.bio}</p>
                <div className="flex flex-wrap gap-1.5">
                  {f.specialization.map((s) => (
                    <span key={s} className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#F3F6FA] text-[#102544]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Projects, Research & Events/Achievements */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Funded Research Projects */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-1">Sponsored R&D</p>
            <h2 className="text-2xl font-bold text-[#102544] mb-6">Projects & Research</h2>
            <div className="space-y-4">
              {department.projects.map((proj) => (
                <div key={proj.title} className="p-5 rounded-xl border border-slate-200 bg-white">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold text-[#234F85]">{proj.agency}</span>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded ${
                        proj.status === 'Ongoing'
                          ? 'bg-[#102544] text-[#C6A15B]'
                          : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      }`}
                    >
                      {proj.status} • {proj.grant}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#102544]">{proj.title}</h3>
                  <p className="text-xs text-slate-600 mt-1.5">Principal Investigator(s): {proj.lead}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Events & Achievements */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-1">Highlights</p>
            <h2 className="text-2xl font-bold text-[#102544] mb-6">Events & Achievements</h2>
            <div className="space-y-4">
              {department.eventsAndAchievements.map((ev) => (
                <div key={ev.title} className="p-5 rounded-xl bg-[#F3F6FA] border border-slate-200">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#234F85]">
                      {ev.type.includes('Award') || ev.type.includes('Achievement') ? (
                        <Award className="w-3.5 h-3.5 text-[#C6A15B]" />
                      ) : (
                        <Sparkles className="w-3.5 h-3.5 text-[#C6A15B]" />
                      )}
                      {ev.type}
                    </span>
                    <span className="text-xs text-slate-500">{ev.date}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#102544]">{ev.title}</h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{ev.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
