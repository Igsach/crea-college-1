import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Search,
  Menu,
  X,
  ChevronDown,
  Phone,
  Mail,
  Bell,
  Download,
  ArrowRight,
  GraduationCap,
} from 'lucide-react';
import { CrestLogo } from './CrestLogo';
import { DEPARTMENTS } from '../data/departmentsData';
import { INSTITUTION_INFO } from '../data/siteData';

interface HeaderProps {
  onOpenSearch: () => void;
}

type MegaKey = 'about' | 'academics' | 'campus' | null;

export function Header({ onOpenSearch }: HeaderProps) {
  const [activeMega, setActiveMega] = useState<MegaKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);

  const closeAll = () => {
    setActiveMega(null);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      {/* Top Institutional Utility Bar */}
      <div className="bg-[#102544] text-slate-200 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 truncate">
            <span className="hidden md:inline-flex items-center gap-1.5 text-[#C6A15B] font-semibold">
              <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
              {INSTITUTION_INFO.accreditation}
            </span>
            <a
              href={`tel:${INSTITUTION_INFO.admissionsPhone}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 text-[#C6A15B]" aria-hidden="true" />
              <span className="hidden sm:inline">Admissions:</span> {INSTITUTION_INFO.admissionsPhone}
            </a>
            <a
              href={`mailto:${INSTITUTION_INFO.email}`}
              className="hidden lg:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3 h-3 text-[#C6A15B]" aria-hidden="true" />
              {INSTITUTION_INFO.email}
            </a>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <Link to="/notices" className="inline-flex items-center gap-1 hover:text-[#C6A15B] transition-colors">
              <Bell className="w-3 h-3 text-[#C6A15B]" aria-hidden="true" />
              <span>Notices</span>
            </Link>
            <span className="text-slate-600" aria-hidden="true">|</span>
            <Link to="/downloads" className="inline-flex items-center gap-1 hover:text-[#C6A15B] transition-colors">
              <Download className="w-3 h-3 text-[#C6A15B]" aria-hidden="true" />
              <span>Downloads</span>
            </Link>
            <span className="text-slate-600 hidden sm:inline" aria-hidden="true">|</span>
            <Link to="/alumni" className="hidden sm:inline hover:text-[#C6A15B] transition-colors">
              Alumni
            </Link>
            <span className="text-slate-600 hidden sm:inline" aria-hidden="true">|</span>
            <Link to="/contact" className="hidden sm:inline hover:text-[#C6A15B] transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className="relative bg-white"
        onMouseLeave={() => setActiveMega(null)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          <Link to="/" onClick={closeAll} className="shrink-0 focus:outline-none">
            <CrestLogo variant="dark" />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-1">
            <div
              onMouseEnter={() => setActiveMega('about')}
              className="relative"
            >
              <button
                type="button"
                onClick={() => setActiveMega(activeMega === 'about' ? null : 'about')}
                className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-semibold rounded-md transition-colors ${
                  activeMega === 'about' ? 'text-[#234F85] bg-[#F3F6FA]' : 'text-[#253247] hover:text-[#102544]'
                }`}
                aria-expanded={activeMega === 'about'}
              >
                Institution
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div
              onMouseEnter={() => setActiveMega('academics')}
              className="relative"
            >
              <button
                type="button"
                onClick={() => setActiveMega(activeMega === 'academics' ? null : 'academics')}
                className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-semibold rounded-md transition-colors ${
                  activeMega === 'academics' ? 'text-[#234F85] bg-[#F3F6FA]' : 'text-[#253247] hover:text-[#102544]'
                }`}
                aria-expanded={activeMega === 'academics'}
              >
                Academics & Departments
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <NavLink
              to="/admissions"
              onMouseEnter={() => setActiveMega(null)}
              className={({ isActive }) =>
                `px-3 py-2 text-sm font-semibold rounded-md transition-colors ${
                  isActive ? 'text-[#234F85] bg-[#F3F6FA]' : 'text-[#253247] hover:text-[#102544]'
                }`
              }
            >
              Admissions
            </NavLink>

            <NavLink
              to="/placements"
              onMouseEnter={() => setActiveMega(null)}
              className={({ isActive }) =>
                `px-3 py-2 text-sm font-semibold rounded-md transition-colors ${
                  isActive ? 'text-[#234F85] bg-[#F3F6FA]' : 'text-[#253247] hover:text-[#102544]'
                }`
              }
            >
              Placements
            </NavLink>

            <NavLink
              to="/research"
              onMouseEnter={() => setActiveMega(null)}
              className={({ isActive }) =>
                `px-3 py-2 text-sm font-semibold rounded-md transition-colors ${
                  isActive ? 'text-[#234F85] bg-[#F3F6FA]' : 'text-[#253247] hover:text-[#102544]'
                }`
              }
            >
              Research
            </NavLink>

            <div
              onMouseEnter={() => setActiveMega('campus')}
              className="relative"
            >
              <button
                type="button"
                onClick={() => setActiveMega(activeMega === 'campus' ? null : 'campus')}
                className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-semibold rounded-md transition-colors ${
                  activeMega === 'campus' ? 'text-[#234F85] bg-[#F3F6FA]' : 'text-[#253247] hover:text-[#102544]'
                }`}
                aria-expanded={activeMega === 'campus'}
              >
                Campus & Life
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <NavLink
              to="/news-events"
              onMouseEnter={() => setActiveMega(null)}
              className={({ isActive }) =>
                `px-3 py-2 text-sm font-semibold rounded-md transition-colors ${
                  isActive ? 'text-[#234F85] bg-[#F3F6FA]' : 'text-[#253247] hover:text-[#102544]'
                }`
              }
            >
              Events & News
            </NavLink>
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-[#F3F6FA] hover:border-[#234F85] text-xs font-semibold text-[#253247] transition-colors"
              aria-label="Open global search"
            >
              <Search className="w-4 h-4 text-[#102544]" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
            </button>

            <Link
              to="/admissions"
              onClick={closeAll}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#102544] hover:bg-[#234F85] text-white text-xs sm:text-sm font-semibold transition-colors shadow-xs"
            >
              Apply Now
              <ArrowRight className="w-3.5 h-3.5 text-[#C6A15B]" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden p-2 rounded-lg border border-slate-200 text-[#102544] hover:bg-[#F3F6FA]"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu Panels */}
        {activeMega && (
          <div className="hidden xl:block absolute left-0 right-0 top-full bg-white border-t border-b border-slate-200 shadow-xl z-50">
            <div className="max-w-7xl mx-auto px-8 py-8">
              {activeMega === 'about' && (
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-4 pr-6 border-r border-slate-100">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C6A15B] mb-2">
                      Institutional Profile
                    </p>
                    <h3 className="text-lg font-bold text-[#102544] mb-2">
                      Nearly Three Decades of Academic Integrity
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      Founded in 1998, Crea College is an autonomous, NAAC A+ accredited institution shaping engineering, technology, and management leaders.
                    </p>
                    <Link
                      to="/about"
                      onClick={closeAll}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#234F85] hover:text-[#102544]"
                    >
                      Explore Institutional Overview <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                  <div className="col-span-8 grid grid-cols-3 gap-4">
                    {[
                      { title: 'About the College', desc: 'Heritage, accreditation, vision & institutional milestones.', to: '/about' },
                      { title: 'Leadership & Governance', desc: 'Board of Governors, Principal, Deans & Academic Council.', to: '/leadership' },
                      { title: 'Notices & Circulars', desc: 'Official statutory notices, exam timetables & schedules.', to: '/notices' },
                      { title: 'Downloads & Prospectus', desc: 'Brochures, academic calendars, syllabi & student forms.', to: '/downloads' },
                      { title: 'Alumni Association', desc: 'Global alumni chapters, mentorship & notable achievers.', to: '/alumni' },
                      { title: 'Contact & Campus Map', desc: 'Campus address, department directory & guided tours.', to: '/contact' },
                    ].map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={closeAll}
                        className="p-4 rounded-lg border border-slate-100 hover:border-[#234F85]/40 hover:bg-[#F3F6FA] transition-all"
                      >
                        <div className="text-sm font-bold text-[#102544]">{item.title}</div>
                        <div className="text-xs text-slate-600 mt-1 leading-relaxed">{item.desc}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {activeMega === 'academics' && (
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-4 pr-6 border-r border-slate-100">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C6A15B] mb-2">
                      Academic Architecture
                    </p>
                    <h3 className="text-lg font-bold text-[#102544] mb-3">
                      Schools, Programs & Faculty
                    </h3>
                    <div className="space-y-2.5">
                      <Link to="/academics" onClick={closeAll} className="block p-3 rounded-lg bg-[#F3F6FA] hover:bg-slate-200/70 transition-colors">
                        <div className="text-sm font-bold text-[#102544]">Academics & Pedagogy</div>
                        <div className="text-xs text-slate-600">NEP-aligned credits, Honors & Minor degrees</div>
                      </Link>
                      <Link to="/programs" onClick={closeAll} className="block p-3 rounded-lg bg-[#F3F6FA] hover:bg-slate-200/70 transition-colors">
                        <div className="text-sm font-bold text-[#102544]">Courses & Programs (UG / PG / Ph.D.)</div>
                        <div className="text-xs text-slate-600">Filter 14 degree tracks across schools</div>
                      </Link>
                      <Link to="/faculty" onClick={closeAll} className="block p-3 rounded-lg bg-[#F3F6FA] hover:bg-slate-200/70 transition-colors">
                        <div className="text-sm font-bold text-[#102544]">Faculty Directory</div>
                        <div className="text-xs text-slate-600">260+ professors, researchers & mentors</div>
                      </Link>
                    </div>
                  </div>
                  <div className="col-span-8">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Seven Academic Departments
                      </span>
                      <Link to="/departments" onClick={closeAll} className="text-xs font-semibold text-[#234F85] hover:underline">
                        View All Departments →
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {DEPARTMENTS.map((dept) => (
                        <Link
                          key={dept.slug}
                          to={`/departments/${dept.slug}`}
                          onClick={closeAll}
                          className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-[#234F85]/40 hover:bg-[#F3F6FA] transition-all group"
                        >
                          <div>
                            <div className="text-sm font-bold text-[#102544] group-hover:text-[#234F85]">
                              {dept.name}
                            </div>
                            <div className="text-xs text-slate-500">{dept.school}</div>
                          </div>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#F3F6FA] text-[#102544]">
                            {dept.code}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeMega === 'campus' && (
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-4 pr-6 border-r border-slate-100">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C6A15B] mb-2">
                      Campus Experience
                    </p>
                    <h3 className="text-lg font-bold text-[#102544] mb-2">
                      42-Acre Residential Knowledge Ecosystem
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      From our 24/7 central library and robotics makerspaces to residential hostels, sports arenas, and 34 student societies.
                    </p>
                  </div>
                  <div className="col-span-8 grid grid-cols-3 gap-4">
                    {[
                      { title: 'Campus & Infrastructure', desc: 'Library, labs, innovation centre, auditorium, hostels, sports & transport.', to: '/campus' },
                      { title: 'Student Life & Societies', desc: 'IEEE, ACM, SAE Motorsport, Aarohan Arts, NSS & mentorship.', to: '/student-life' },
                      { title: 'Events & Campus News', desc: 'Convocations, national hackathons, symposia & campus updates.', to: '/news-events' },
                    ].map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={closeAll}
                        className="p-4 rounded-lg border border-slate-100 hover:border-[#234F85]/40 hover:bg-[#F3F6FA] transition-all"
                      >
                        <div className="text-sm font-bold text-[#102544]">{item.title}</div>
                        <div className="text-xs text-slate-600 mt-1.5 leading-relaxed">{item.desc}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile / Tablet Navigation Drawer */}
        {mobileOpen && (
          <div className="xl:hidden border-t border-slate-200 bg-white max-h-[80vh] overflow-y-auto">
            <div className="px-4 py-4 space-y-2">
              <div>
                <button
                  type="button"
                  onClick={() => setMobileSection(mobileSection === 'inst' ? null : 'inst')}
                  className="w-full flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-bold text-[#102544] hover:bg-[#F3F6FA]"
                >
                  Institution
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileSection === 'inst' ? 'rotate-180' : ''}`} />
                </button>
                {mobileSection === 'inst' && (
                  <div className="pl-4 py-1 space-y-1">
                    <Link to="/about" onClick={closeAll} className="block py-1.5 text-sm text-slate-700">About the College</Link>
                    <Link to="/leadership" onClick={closeAll} className="block py-1.5 text-sm text-slate-700">Leadership</Link>
                    <Link to="/alumni" onClick={closeAll} className="block py-1.5 text-sm text-slate-700">Alumni</Link>
                    <Link to="/notices" onClick={closeAll} className="block py-1.5 text-sm text-slate-700">Notices & Circulars</Link>
                    <Link to="/downloads" onClick={closeAll} className="block py-1.5 text-sm text-slate-700">Downloads</Link>
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileSection(mobileSection === 'acad' ? null : 'acad')}
                  className="w-full flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-bold text-[#102544] hover:bg-[#F3F6FA]"
                >
                  Academics & Departments
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileSection === 'acad' ? 'rotate-180' : ''}`} />
                </button>
                {mobileSection === 'acad' && (
                  <div className="pl-4 py-1 space-y-1">
                    <Link to="/academics" onClick={closeAll} className="block py-1.5 text-sm font-semibold text-[#234F85]">Academics Overview</Link>
                    <Link to="/programs" onClick={closeAll} className="block py-1.5 text-sm font-semibold text-[#234F85]">Courses & Programs</Link>
                    <Link to="/departments" onClick={closeAll} className="block py-1.5 text-sm font-semibold text-[#234F85]">All Departments</Link>
                    <Link to="/faculty" onClick={closeAll} className="block py-1.5 text-sm font-semibold text-[#234F85]">Faculty Directory</Link>
                    <div className="pt-1 border-t border-slate-100 mt-1">
                      {DEPARTMENTS.map((d) => (
                        <Link key={d.slug} to={`/departments/${d.slug}`} onClick={closeAll} className="block py-1 text-xs text-slate-600">
                          • {d.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <Link to="/admissions" onClick={closeAll} className="block py-2.5 px-3 rounded-lg text-sm font-bold text-[#102544] hover:bg-[#F3F6FA]">
                Admissions Portal
              </Link>
              <Link to="/placements" onClick={closeAll} className="block py-2.5 px-3 rounded-lg text-sm font-bold text-[#102544] hover:bg-[#F3F6FA]">
                Placements
              </Link>
              <Link to="/research" onClick={closeAll} className="block py-2.5 px-3 rounded-lg text-sm font-bold text-[#102544] hover:bg-[#F3F6FA]">
                Research & Innovation
              </Link>
              <Link to="/campus" onClick={closeAll} className="block py-2.5 px-3 rounded-lg text-sm font-bold text-[#102544] hover:bg-[#F3F6FA]">
                Campus & Infrastructure
              </Link>
              <Link to="/student-life" onClick={closeAll} className="block py-2.5 px-3 rounded-lg text-sm font-bold text-[#102544] hover:bg-[#F3F6FA]">
                Student Life
              </Link>
              <Link to="/news-events" onClick={closeAll} className="block py-2.5 px-3 rounded-lg text-sm font-bold text-[#102544] hover:bg-[#F3F6FA]">
                Events & News
              </Link>
              <Link to="/contact" onClick={closeAll} className="block py-2.5 px-3 rounded-lg text-sm font-bold text-[#102544] hover:bg-[#F3F6FA]">
                Contact Us
              </Link>

              <div className="pt-2">
                <Link
                  to="/admissions"
                  onClick={closeAll}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#102544] text-white text-sm font-bold"
                >
                  Apply for Admissions 2027–28
                  <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
