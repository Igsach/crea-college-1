import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Sparkles, HeartHandshake, Trophy, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { STUDENT_CLUBS } from '../data/campusAndStudentData';
import { usePageSEO } from '../utils/seo';

export function StudentLifePage() {
  usePageSEO(
    'Student Life & Clubs',
    'Experience life at Crea College: 34 student clubs, IEEE & ACM chapters, SAE Motorsport, Aarohan cultural festival, NSS outreach, and student wellbeing.'
  );

  const [clubCat, setClubCat] = useState('All');
  const categories = ['All', 'Technical', 'Cultural & Arts', 'Social & Leadership'];

  const visibleClubs =
    clubCat === 'All' ? STUDENT_CLUBS : STUDENT_CLUBS.filter((c) => c.category === clubCat);

  const supportPillars = [
    {
      icon: Users,
      title: 'Student Senate & Council',
      description:
        'Elected student council representatives manage cultural budgets, inter-collegiate festivals, and hostel dining committees.',
    },
    {
      icon: HeartHandshake,
      title: 'Wellness, Counselling & Mentorship',
      description:
        'Full-time clinical counselors, peer mentors, and 24/7 campus infirmary ensuring emotional and physical wellbeing.',
    },
    {
      icon: Trophy,
      title: 'Inter-University Varsity Athletics',
      description:
        '14 varsity squads competing in state and national championships across cricket, basketball, athletics, chess, and badminton.',
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Campus Culture & Community"
        title="Student Life at Crea College"
        description="Beyond classrooms and laboratories, students lead 34 vibrant societies spanning robotics, motorsport, music, cinema, entrepreneurship, and social impact."
        breadcrumbs={[{ label: 'Campus', to: '/campus' }, { label: 'Student Life' }]}
        image="/images/auditorium.jpg"
      />

      {/* Support Pillars */}
      <section className="py-14 bg-[#F3F6FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {supportPillars.map((p) => (
            <div key={p.title} className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="p-3 rounded-lg bg-[#102544] text-[#C6A15B] inline-block mb-4">
                <p.icon className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-[#102544] mb-2">{p.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Clubs Directory */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-1">Clubs & Chapters</p>
              <h2 className="text-3xl font-bold text-[#102544]">Active Student Organizations</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setClubCat(c)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
                    clubCat === c
                      ? 'bg-[#102544] text-[#C6A15B]'
                      : 'bg-[#F3F6FA] text-[#253247] hover:bg-slate-200'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleClubs.map((club) => (
              <article key={club.name} className="rounded-2xl border border-slate-200 p-6 sm:p-7 hover:border-[#234F85] transition-colors flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#102544] text-[#C6A15B]">
                      {club.category}
                    </span>
                    <span className="text-xs font-semibold text-[#234F85]">{club.members}</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#102544]">{club.name}</h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{club.description}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#102544]">
                    <Sparkles className="w-3.5 h-3.5 text-[#C6A15B]" /> Flagship: {club.flagshipEvent}
                  </span>
                  <span className="text-slate-500">Advisor: {club.advisor}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/news-events"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#102544] text-white text-sm font-bold hover:bg-[#234F85]"
            >
              View Upcoming Campus Festivals & Events <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
