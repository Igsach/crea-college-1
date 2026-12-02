import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { CrestLogo } from './CrestLogo';
import { INSTITUTION_INFO } from '../data/siteData';
import { DEPARTMENTS } from '../data/departmentsData';

export function Footer() {
  return (
    <footer className="bg-[#102544] text-slate-300 border-t-4 border-[#C6A15B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Brand & Contact */}
          <div className="lg:col-span-4 space-y-5">
            <CrestLogo variant="light" showTagline />
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {INSTITUTION_INFO.tagline} A premier autonomous institution committed to undergraduate, postgraduate, and doctoral excellence.
            </p>
            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{INSTITUTION_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C6A15B] shrink-0" aria-hidden="true" />
                <span>{INSTITUTION_INFO.phone} (General) | {INSTITUTION_INFO.admissionsPhone} (Admissions)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C6A15B] shrink-0" aria-hidden="true" />
                <span>{INSTITUTION_INFO.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#C6A15B] shrink-0" aria-hidden="true" />
                <span>{INSTITUTION_INFO.officeHours}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Institution & Governance */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#C6A15B] mb-4">
              Institution
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">About the College</Link></li>
              <li><Link to="/leadership" className="hover:text-white transition-colors">Leadership</Link></li>
              <li><Link to="/academics" className="hover:text-white transition-colors">Academics</Link></li>
              <li><Link to="/programs" className="hover:text-white transition-colors">Courses & Programs</Link></li>
              <li><Link to="/faculty" className="hover:text-white transition-colors">Faculty Directory</Link></li>
              <li><Link to="/research" className="hover:text-white transition-colors">Research & Innovation</Link></li>
            </ul>
          </div>

          {/* Column 3: Departments */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#C6A15B] mb-4">
              Academic Departments
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/departments" className="font-semibold text-white hover:text-[#C6A15B] transition-colors">All Departments Overview</Link></li>
              {DEPARTMENTS.map((dept) => (
                <li key={dept.slug}>
                  <Link to={`/departments/${dept.slug}`} className="hover:text-white transition-colors">
                    {dept.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Admissions, Campus & Resources */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#C6A15B] mb-4">
              Admissions & Campus
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/admissions" className="hover:text-white transition-colors">Admissions Portal 2027–28</Link></li>
              <li><Link to="/placements" className="hover:text-white transition-colors">Placements & Career Cell</Link></li>
              <li><Link to="/campus" className="hover:text-white transition-colors">Campus & Infrastructure</Link></li>
              <li><Link to="/student-life" className="hover:text-white transition-colors">Student Life & Clubs</Link></li>
              <li><Link to="/news-events" className="hover:text-white transition-colors">Events & News</Link></li>
              <li><Link to="/notices" className="hover:text-white transition-colors">Notices & Circulars</Link></li>
              <li><Link to="/downloads" className="hover:text-white transition-colors">Downloads & Prospectus</Link></li>
              <li><Link to="/alumni" className="hover:text-white transition-colors">Alumni Network</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} Crea College. All rights reserved. • {INSTITUTION_INFO.affiliation}
          </div>
          <div>
            Institutional Demonstration Portal • Placement & sample metrics labeled as Demo Data
          </div>
        </div>
      </div>
    </footer>
  );
}
