import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Calendar,
  Compass,
  Download,
  FileText,
  FlaskConical,
  GraduationCap,
  Layers,
  Sparkles,
  Users,
} from 'lucide-react';
import { usePageSEO } from '../utils/seo';
import { INSTITUTIONAL_STATS, INSTITUTION_INFO } from '../data/siteData';
import { DEPARTMENTS } from '../data/departmentsData';
import { ACADEMIC_PROGRAMS } from '../data/programsData';
import { FACULTY_DIRECTORY } from '../data/facultyData';
import { CAMPUS_FACILITIES, RESEARCH_CENTERS, STUDENT_CLUBS } from '../data/campusAndStudentData';
import { PLACEMENT_HIGHLIGHTS } from '../data/admissionsAndPlacementsData';
import { NEWS_AND_EVENTS, NOTICES_CIRCULARS, DOWNLOAD_RESOURCES } from '../data/newsNoticesDownloadsData';
import { RecruiterLogos } from '../components/RecruiterLogos';
import { AdmissionEnquiryForm } from '../components/AdmissionEnquiryForm';
import { triggerDocumentDownload } from '../utils/downloadHelper';

export function HomePage() {
  usePageSEO(
    'Home — Building Knowledge. Creating Opportunities. Shaping Futures.',
    'Crea College is an autonomous, NAAC A+ accredited engineering and management institution offering B.Tech, BBA, M.Tech, MBA, M.Sc., and Ph.D. programs.'
  );

  const ugPrograms = ACADEMIC_PROGRAMS.filter((p) => p.level === 'Undergraduate').slice(0, 4);
  const pgPrograms = ACADEMIC_PROGRAMS.filter((p) => p.level === 'Postgraduate').slice(0, 4);
  const featuredFaculty = FACULTY_DIRECTORY.filter((f) => f.isHod).slice(0, 4);
  const featuredFacilities = CAMPUS_FACILITIES.slice(0, 6);
  const prospectus = DOWNLOAD_RESOURCES[0];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#102544] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero-campus.jpg"
            alt="Crea College central academic quadrangle at golden hour"
            className="w-full h-full object-cover object-center"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102544]/95 via-[#102544]/80 to-[#102544]/40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#C6A15B]/50 backdrop-blur-xs text-xs font-bold tracking-[0.14em] uppercase text-[#C6A15B] mb-6">
              <Award className="w-3.5 h-3.5" aria-hidden="true" />
              {INSTITUTION_INFO.accreditation}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.08]">
              Building Knowledge. Creating Opportunities. Shaping Futures.
            </h1>

            <p className="mt-6 text-base sm:text-lg lg:text-xl text-slate-200 leading-relaxed max-w-2xl">
              An autonomous higher education institution uniting rigorous engineering sciences, transformative research, and analytical management leadership for the global economy.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/admissions"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#C6A15B] hover:bg-[#b5904b] text-[#102544] text-sm sm:text-base font-extrabold transition-all shadow-lg"
              >
                Apply Now
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/programs"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/30 text-white text-sm sm:text-base font-semibold backdrop-blur-xs transition-all"
              >
                Explore Programs
              </Link>
              <button
                type="button"
                onClick={() => triggerDocumentDownload('Crea-College-Prospectus-2027-28.html', prospectus.title, prospectus.documentBody)}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg text-slate-200 hover:text-[#C6A15B] text-sm font-semibold transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                Prospectus 2027–28
              </button>
            </div>
          </div>
        </div>

        {/* Hero Bottom Quick Notice Strip */}
        <div className="relative bg-[#0B1B33]/90 border-t border-white/10 backdrop-blur-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
            <div className="flex items-center gap-2.5 text-slate-200">
              <span className="px-2 py-0.5 rounded bg-[#C6A15B] text-[#102544] font-extrabold text-[10px] uppercase tracking-wider shrink-0">
                Admissions 2027–28
              </span>
              <span className="truncate">
                Online applications open for B.Tech, BBA (Honors), M.Tech, MBA & Ph.D. programs. Early scholarship window closes 15 March 2027.
              </span>
            </div>
            <Link to="/notices" className="text-[#C6A15B] font-semibold hover:underline shrink-0 inline-flex items-center gap-1">
              All Notices <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. COLLEGE INTRODUCTION & INSTITUTIONAL STATISTICS */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-2">
                About Crea College
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#102544] leading-tight">
                An Institution Grounded in Scholarship, Inquiry & Real-World Impact
              </h2>
              <p className="mt-5 text-base text-[#253247] leading-relaxed">
                Established in 1998, Crea College has evolved into a premier autonomous center for undergraduate, postgraduate, and doctoral education. Across seven multidisciplinary departments, our scholars pair foundational theory with studio-based engineering, funded research, and ethical leadership.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#234F85] hover:text-[#102544]"
                >
                  Read Institutional Heritage <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/leadership"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#234F85] hover:text-[#102544]"
                >
                  Meet Leadership <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {INSTITUTIONAL_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="p-6 rounded-xl bg-[#F3F6FA] border border-slate-200/80 flex flex-col justify-between"
                >
                  <div className="text-3xl font-extrabold text-[#102544]">{stat.value}</div>
                  <div className="mt-3">
                    <div className="text-sm font-bold text-[#234F85]">{stat.label}</div>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{stat.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. ACADEMIC DEPARTMENTS */}
      <section className="py-16 lg:py-24 bg-[#F3F6FA] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-2">
                Academic Schools & Departments
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#102544]">
                Seven Specialized Departments
              </h2>
            </div>
            <Link
              to="/departments"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#102544] text-sm font-bold text-[#102544] hover:bg-[#102544] hover:text-white transition-colors self-start md:self-auto"
            >
              Explore All Departments <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEPARTMENTS.map((dept) => (
              <Link
                key={dept.slug}
                to={`/departments/${dept.slug}`}
                className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-[#234F85] hover:shadow-lg transition-all flex flex-col"
              >
                <div className="h-44 overflow-hidden relative bg-[#102544]">
                  <img
                    src={dept.image}
                    alt={`${dept.name} facility`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#102544]/90 text-[#C6A15B] text-[11px] font-bold tracking-wider uppercase">
                    {dept.code} • Est. {dept.established}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#234F85] mb-1">
                      {dept.school}
                    </p>
                    <h3 className="text-lg font-bold text-[#102544] group-hover:text-[#234F85] transition-colors">
                      {dept.name}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">{dept.tagline}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#102544]">
                    <span>{dept.stats.facultyCount} Faculty • {dept.stats.labsCount} Labs</span>
                    <span className="inline-flex items-center gap-1 text-[#234F85] group-hover:translate-x-1 transition-transform">
                      Department Page <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. UNDERGRADUATE & POSTGRADUATE PROGRAMS */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-2">
              Academic Offerings
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#102544]">
              Undergraduate & Postgraduate Programs
            </h2>
            <p className="mt-3 text-base text-slate-600">
              NEP-aligned autonomous degree pathways combining deep core mastery with interdisciplinary Honors, Minors, and funded research tracks.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Undergraduate Column */}
            <div className="rounded-2xl border border-slate-200 bg-[#F3F6FA] p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-[#102544] text-[#C6A15B]">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#102544]">Undergraduate Degrees</h3>
                    <p className="text-xs text-slate-600">B.Tech & BBA (Honors) Programs</p>
                  </div>
                </div>
                <Link to="/programs?level=Undergraduate" className="text-xs font-bold text-[#234F85] hover:underline">
                  View All →
                </Link>
              </div>
              <div className="space-y-3">
                {ugPrograms.map((prog) => (
                  <div key={prog.id} className="bg-white rounded-xl p-4 border border-slate-200/80 flex items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-bold text-[#102544]">{prog.title}</div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {prog.duration} • {prog.intake} • {prog.accreditation}
                      </div>
                    </div>
                    <Link
                      to="/programs"
                      className="shrink-0 text-xs font-bold text-[#234F85] hover:text-[#102544] px-3 py-1.5 rounded bg-[#F3F6FA]"
                    >
                      Details
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Postgraduate Column */}
            <div className="rounded-2xl border border-slate-200 bg-[#F3F6FA] p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-[#234F85] text-white">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#102544]">Postgraduate & Doctoral</h3>
                    <p className="text-xs text-slate-600">M.Tech, MBA, M.Sc. & Ph.D. Tracks</p>
                  </div>
                </div>
                <Link to="/programs?level=Postgraduate" className="text-xs font-bold text-[#234F85] hover:underline">
                  View All →
                </Link>
              </div>
              <div className="space-y-3">
                {pgPrograms.map((prog) => (
                  <div key={prog.id} className="bg-white rounded-xl p-4 border border-slate-200/80 flex items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-bold text-[#102544]">{prog.title}</div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {prog.duration} • {prog.intake} • {prog.accreditation}
                      </div>
                    </div>
                    <Link
                      to="/programs"
                      className="shrink-0 text-xs font-bold text-[#234F85] hover:text-[#102544] px-3 py-1.5 rounded bg-[#F3F6FA]"
                    >
                      Details
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#102544] hover:bg-[#234F85] text-white text-sm font-bold transition-colors"
            >
              Browse All 14 Programs & Filter by Discipline <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. FACULTY HIGHLIGHTS */}
      <section className="py-16 lg:py-24 bg-[#F3F6FA] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-2">
                Academic Mentors
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#102544]">
                Distinguished Faculty Highlights
              </h2>
              <p className="mt-2 text-base text-slate-600 max-w-2xl">
                Over 72% of Crea College faculty hold doctoral degrees from premier institutes, actively advising funded national research and student capstones.
              </p>
            </div>
            <Link
              to="/faculty"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#102544] text-sm font-bold text-[#102544] hover:bg-[#102544] hover:text-white transition-colors self-start md:self-auto"
            >
              Full Faculty Directory <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredFaculty.map((member) => (
              <div key={member.id} className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-12 h-12 rounded-full bg-[#102544] text-[#C6A15B] font-extrabold text-sm flex items-center justify-center shrink-0">
                      {member.initials}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#102544] leading-snug">{member.name}</h3>
                      <p className="text-xs font-semibold text-[#234F85]">{member.departmentName}</p>
                    </div>
                  </div>
                  <p className="text-xs font-semibold text-slate-500 mb-2">{member.qualification}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{member.bio}</p>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>{member.publications} Publications</span>
                  <span>{member.experienceYears} Yrs Exp.</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PLACEMENT ACHIEVEMENTS & RECRUITER LOGOS */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#F3F6FA] border border-[#C6A15B]/50 text-[11px] font-bold uppercase tracking-wider text-[#102544] mb-3">
                Career Outcomes • Fictional Demo Data Showcase
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#102544]">
                Placement Achievements & Recruiting Partners
              </h2>
            </div>
            <Link
              to="/placements"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#102544] text-white text-sm font-bold hover:bg-[#234F85] transition-colors self-start lg:self-auto"
            >
              Explore Placement Portal <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {PLACEMENT_HIGHLIGHTS.slice(0, 4).map((item) => (
              <div key={item.label} className="p-6 rounded-xl bg-[#102544] text-white">
                <div className="text-3xl font-extrabold text-[#C6A15B]">{item.value}</div>
                <div className="text-sm font-semibold text-white mt-2">{item.label}</div>
                <div className="text-[11px] text-slate-300 mt-1">{item.note}</div>
              </div>
            ))}
          </div>

          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
              Featured Recruiting Partners (Demonstration Assets)
            </h3>
            <span className="text-xs text-slate-500">185+ Total Campus Partners (Demo)</span>
          </div>
          <RecruiterLogos compact />
        </div>
      </section>

      {/* 7. RESEARCH & INNOVATION */}
      <section className="py-16 lg:py-24 bg-[#102544] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-2">
                Research & Innovation
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                Translational Scholarship & Deep-Tech Incubation
              </h2>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">
                With ₹7+ Crore in active external research grants, 32 filed patents, and a 24/7 Prototyping & Incubation Centre, Crea College empowers faculty and students to solve high-stakes engineering and societal problems.
              </p>
              <div className="mt-6">
                <Link
                  to="/research"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#C6A15B] hover:bg-[#b5904b] text-[#102544] text-sm font-extrabold transition-colors"
                >
                  Explore Research Centers <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {RESEARCH_CENTERS.map((rc) => (
                <div key={rc.name} className="p-6 rounded-xl bg-white/5 border border-white/15 hover:border-[#C6A15B]/60 transition-colors">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <FlaskConical className="w-5 h-5 text-[#C6A15B]" aria-hidden="true" />
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-white/10 text-slate-200">
                      {rc.patents} Patents
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white leading-snug">{rc.name}</h3>
                  <p className="text-xs text-[#C6A15B] font-semibold mt-1">{rc.leadDepartment}</p>
                  <p className="text-xs text-slate-300 mt-2.5 leading-relaxed">{rc.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. CAMPUS FACILITIES & STUDENT ACTIVITIES */}
      <section className="py-16 lg:py-24 bg-[#F3F6FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-2">
                42-Acre Knowledge Campus
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#102544]">
                Campus Infrastructure & Student Life
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/campus"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-slate-300 text-xs sm:text-sm font-bold text-[#102544] hover:border-[#234F85]"
              >
                <Building2 className="w-4 h-4 text-[#234F85]" /> All Campus Facilities
              </Link>
              <Link
                to="/student-life"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#102544] text-white text-xs sm:text-sm font-bold hover:bg-[#234F85]"
              >
                <Sparkles className="w-4 h-4 text-[#C6A15B]" /> Student Clubs & Life
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {featuredFacilities.map((fac) => (
              <div key={fac.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col">
                <div className="h-48 overflow-hidden">
                  <img
                    src={fac.image}
                    alt={fac.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#234F85]">
                      {fac.category}
                    </span>
                    <h3 className="text-lg font-bold text-[#102544] mt-1">{fac.name}</h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">{fac.summary}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-slate-500">
                    {fac.areaOrCapacity}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Student Activities Strip */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="text-xl font-bold text-[#102544]">Vibrant Student Societies & Activities</h3>
                <p className="text-sm text-slate-600 mt-1">
                  34 student-led technical guilds, performing arts ensembles, motorsport teams, and social outreach chapters.
                </p>
              </div>
              <Link to="/student-life" className="text-sm font-bold text-[#234F85] hover:underline shrink-0">
                Explore All Clubs →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {STUDENT_CLUBS.slice(0, 4).map((club) => (
                <div key={club.name} className="p-4 rounded-xl bg-[#F3F6FA] border border-slate-200/70">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#C6A15B] bg-[#102544] inline-block px-2 py-0.5 rounded mb-2">
                    {club.category}
                  </div>
                  <div className="text-sm font-bold text-[#102544]">{club.name}</div>
                  <div className="text-xs text-slate-600 mt-1">{club.flagshipEvent}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. LATEST NEWS, EVENTS & IMPORTANT ANNOUNCEMENTS */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* News & Events */}
            <div className="lg:col-span-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-1">
                    Campus Chronicles
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#102544]">Latest News & Upcoming Events</h2>
                </div>
                <Link to="/news-events" className="text-sm font-bold text-[#234F85] hover:underline">
                  View All →
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {NEWS_AND_EVENTS.slice(0, 4).map((item) => (
                  <Link
                    key={item.slug}
                    to={`/news-events/${item.slug}`}
                    className="group rounded-xl border border-slate-200 overflow-hidden hover:border-[#234F85] hover:shadow-md transition-all flex flex-col"
                  >
                    <div className="h-40 overflow-hidden relative">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-[#102544] text-[#C6A15B] text-[10px] font-bold uppercase tracking-wider">
                        {item.type}
                      </span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                          <Calendar className="w-3.5 h-3.5 text-[#234F85]" />
                          <span>{item.date}</span>
                        </div>
                        <h3 className="text-base font-bold text-[#102544] group-hover:text-[#234F85] leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">{item.summary}</p>
                      </div>
                      <span className="mt-4 text-xs font-bold text-[#234F85] inline-flex items-center gap-1">
                        Read Full Story <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Notices & Circulars Board */}
            <div className="lg:col-span-4">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-1">
                    Official Board
                  </p>
                  <h2 className="text-2xl font-bold text-[#102544]">Important Notices</h2>
                </div>
                <Link to="/notices" className="text-sm font-bold text-[#234F85] hover:underline">
                  Archive →
                </Link>
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#F3F6FA] divide-y divide-slate-200">
                {NOTICES_CIRCULARS.slice(0, 5).map((notice) => (
                  <Link
                    key={notice.id}
                    to="/notices"
                    className="block p-4 hover:bg-white transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#102544] text-white">
                        {notice.category}
                      </span>
                      <span className="text-[11px] font-medium text-slate-500">{notice.date}</span>
                    </div>
                    <h3 className="text-sm font-bold text-[#102544] leading-snug">{notice.title}</h3>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">{notice.summary}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. ADMISSIONS INFORMATION & QUICK ENQUIRY */}
      <section className="py-16 lg:py-24 bg-[#F3F6FA] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-2">
                Admissions 2027–28
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#102544] leading-tight">
                Begin Your Academic Journey at Crea College
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Explore eligibility criteria, important deadlines, scholarship waivers, and residential options. Connect directly with our Admissions Office or visit our campus.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  { icon: Compass, title: 'Merit & Need Scholarships', desc: 'Up to 100% tuition waiver for high-ranking and EWS scholars.' },
                  { icon: Layers, title: 'NEP-Aligned Honors & Minors', desc: 'Pair engineering majors with AI, VLSI, or Management minors.' },
                  { icon: Users, title: 'Guided Campus Tours', desc: 'Monday–Saturday campus & laboratory visits for families.' },
                  { icon: FileText, title: 'Transparent Fee Schedule', desc: 'Full fee breakdown & UGC-compliant refund policies online.' },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3 p-3.5 rounded-lg bg-white border border-slate-200">
                    <item.icon className="w-5 h-5 text-[#234F85] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-[#102544]">{item.title}</div>
                      <div className="text-xs text-slate-600">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <Link
                  to="/admissions"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#234F85] hover:text-[#102544]"
                >
                  Open Complete Admissions Portal <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <h3 className="text-xl font-bold text-[#102544] mb-1">Admission Enquiry & Counselling Request</h3>
              <p className="text-sm text-slate-600 mb-6">
                Submit your academic details to receive the program brochure, fee schedule, and counselling dates.
              </p>
              <AdmissionEnquiryForm compact />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
