import { Link } from 'react-router-dom';
import { BookOpen, Layers, Award, Calendar, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { usePageSEO } from '../utils/seo';

export function AcademicsPage() {
  usePageSEO(
    'Academics & Curriculum Framework',
    'Discover Crea College’s autonomous NEP-aligned credit architecture, Honors & Minor tracks, outcome-based pedagogy, and academic calendar.'
  );

  const pillars = [
    {
      icon: Layers,
      title: 'NEP-Aligned Flexible Credit Architecture',
      description:
        'A 160-credit B.Tech framework enabling students to customize up to 25% of their degree through interdisciplinary electives, studio projects, and research credits.',
    },
    {
      icon: Award,
      title: 'Honors & Interdisciplinary Minor Tracks',
      description:
        'High-achieving scholars may earn an Honors degree in AI, VLSI, or Structural Resilience, or a 20-credit Minor in Management, Economics, or Robotics.',
    },
    {
      icon: BookOpen,
      title: 'Studio-Based & Experiential Pedagogy',
      description:
        'Core theory lectures are paired with 4-hour laboratory studios, open-ended design challenges, and mandatory six-month industry or research capstones.',
    },
    {
      icon: Calendar,
      title: 'Continuous Assessment & Academic Integrity',
      description:
        'Balanced 40% continuous internal evaluation (projects, seminars, lab practicums) and 60% end-semester examinations under transparent autonomous rubrics.',
    },
  ];

  const creditDistribution = [
    { category: 'Basic Sciences & Applied Mathematics', credits: '24 Credits', share: '15%' },
    { category: 'Engineering / Domain Core & Studio Labs', credits: '68 Credits', share: '42.5%' },
    { category: 'Departmental Specialization Electives', credits: '24 Credits', share: '15%' },
    { category: 'Open & Multidisciplinary Electives', credits: '12 Credits', share: '7.5%' },
    { category: 'Humanities, Social Sciences & Management', credits: '12 Credits', share: '7.5%' },
    { category: 'Summer Internships & Senior Capstone Thesis', credits: '20 Credits', share: '12.5%' },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Academic Excellence"
        title="Academics & Curriculum Architecture"
        description="Our autonomous academic framework balances foundational theory, hands-on studio engineering, and multidisciplinary breadth across undergraduate, postgraduate, and doctoral tracks."
        breadcrumbs={[{ label: 'Academics' }]}
        image="/images/library.jpg"
      />

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {pillars.map((p) => (
              <div key={p.title} className="p-7 rounded-2xl border border-slate-200 bg-[#F3F6FA]">
                <div className="p-3 rounded-lg bg-[#102544] text-[#C6A15B] inline-block mb-4">
                  <p.icon className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold text-[#102544] mb-2">{p.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-2">
                Undergraduate Degree Structure
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#102544] mb-4">
                160-Credit B.Tech Distribution (R-2026)
              </h2>
              <div className="overflow-hidden rounded-xl border border-slate-200">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-[#102544] text-white text-xs uppercase tracking-wider">
                    <tr>
                      <th className="py-3.5 px-5">Curricular Component</th>
                      <th className="py-3.5 px-5">Credits</th>
                      <th className="py-3.5 px-5">Weightage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {creditDistribution.map((row) => (
                      <tr key={row.category} className="hover:bg-[#F3F6FA]">
                        <td className="py-3.5 px-5 font-semibold text-[#102544]">{row.category}</td>
                        <td className="py-3.5 px-5 text-[#234F85] font-bold">{row.credits}</td>
                        <td className="py-3.5 px-5 text-slate-600">{row.share}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#102544] text-white rounded-2xl p-7 sm:p-8 space-y-5">
              <h3 className="text-xl font-bold text-white">Academic Support & Resources</h3>
              <ul className="space-y-3 text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                  Faculty Mentor-Mentee ratio of 1:15 across all academic years
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                  Academic Bank of Credits (ABC) & NPTEL/SWAYAM credit transfer integration
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                  Bridge mathematics & technical communication clinics for incoming freshmen
                </li>
              </ul>

              <div className="pt-4 border-t border-white/15 flex flex-col gap-3">
                <Link
                  to="/programs"
                  className="inline-flex items-center justify-between px-4 py-3 rounded-lg bg-[#C6A15B] text-[#102544] text-sm font-extrabold"
                >
                  Browse Courses & Programs <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/departments"
                  className="inline-flex items-center justify-between px-4 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold"
                >
                  Explore Seven Departments <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/downloads"
                  className="inline-flex items-center justify-between px-4 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold"
                >
                  Download Academic Calendar & Syllabi <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
