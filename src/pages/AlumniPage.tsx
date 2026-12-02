import { useState, type FormEvent } from 'react';
import { Globe, Quote, Users, CheckCircle2, Send } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ALUMNI_CHAPTERS, ALUMNI_STORIES } from '../data/newsNoticesDownloadsData';
import { usePageSEO } from '../utils/seo';

export function AlumniPage() {
  usePageSEO(
    'Alumni Association',
    'Connect with Crea College’s 18,000+ global alumni network, regional chapters, mentorship programs, and alumni registration.'
  );

  const [form, setForm] = useState({ name: '', batch: '', degree: 'B.Tech Computer Engineering', email: '', organization: '' });
  const [registered, setRegistered] = useState(false);

  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@')) return;
    setRegistered(true);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Crea Global Alumni Network"
        title="Alumni Community & Chapters"
        description="Over 18,000 Crea College graduates leading engineering organizations, research laboratories, and enterprises across 28 countries."
        breadcrumbs={[{ label: 'Alumni' }]}
        image="/images/hero-campus.jpg"
      />

      {/* Notable Alumni Stories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-1">Alumni Spotlights</p>
            <h2 className="text-3xl font-bold text-[#102544]">Distinguished Graduates</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {ALUMNI_STORIES.map((alum) => (
              <article key={alum.name} className="rounded-2xl border border-slate-200 p-6 sm:p-7 bg-[#F3F6FA]">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-[#102544] text-[#C6A15B] font-extrabold text-lg flex items-center justify-center shrink-0">
                    {alum.initials}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#102544]">{alum.name}</h3>
                    <p className="text-xs font-bold text-[#234F85]">
                      {alum.role}, {alum.organization}
                    </p>
                    <p className="text-xs text-slate-500">
                      {alum.degree} • {alum.batch} • {alum.location}
                    </p>
                  </div>
                </div>
                <blockquote className="text-sm text-[#253247] italic leading-relaxed flex gap-2 bg-white p-4 rounded-xl border border-slate-200/80">
                  <Quote className="w-4 h-4 text-[#C6A15B] shrink-0 mt-1" />
                  <span>“{alum.story}”</span>
                </blockquote>
              </article>
            ))}
          </div>

          {/* Chapters & Registration */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 mb-4">
                <Globe className="w-5 h-5 text-[#234F85]" />
                <h2 className="text-2xl font-bold text-[#102544]">Regional & International Chapters</h2>
              </div>
              <div className="space-y-3">
                {ALUMNI_CHAPTERS.map((ch) => (
                  <div key={ch.city} className="p-4 rounded-xl border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-[#102544]">{ch.city}</h3>
                      <p className="text-xs text-slate-500">Chapter Lead: {ch.lead} • {ch.meetups}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#234F85] bg-[#F3F6FA] px-3 py-1 rounded-lg shrink-0">
                      <Users className="w-3.5 h-3.5" /> {ch.members}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#102544] text-white rounded-2xl p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C6A15B] mb-1">Stay Connected</p>
              <h2 className="text-2xl font-bold text-white mb-2">Alumni Portal & Mentorship Sign-Up</h2>
              <p className="text-sm text-slate-300 mb-6">
                Update your alumni directory record, receive Homecoming invitations, or volunteer as a senior student career mentor.
              </p>

              {registered ? (
                <div className="p-6 rounded-xl bg-white/10 border border-[#C6A15B]/50 text-center">
                  <CheckCircle2 className="w-8 h-8 text-[#C6A15B] mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-white">Alumni Record Updated</h3>
                  <p className="text-xs text-slate-200 mt-1">
                    Welcome back, {form.name}. The Office of Alumni Relations will verify your graduation batch and share your chapter invite.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleRegister} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full Name *"
                      className="px-3.5 py-2.5 rounded-lg bg-white text-sm text-[#102544]"
                    />
                    <input
                      type="text"
                      required
                      value={form.batch}
                      onChange={(e) => setForm({ ...form, batch: e.target.value })}
                      placeholder="Graduation Year (e.g., 2018) *"
                      className="px-3.5 py-2.5 rounded-lg bg-white text-sm text-[#102544]"
                    />
                  </div>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Personal or Work Email *"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white text-sm text-[#102544]"
                  />
                  <input
                    type="text"
                    value={form.organization}
                    onChange={(e) => setForm({ ...form, organization: e.target.value })}
                    placeholder="Current Organization & Role"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white text-sm text-[#102544]"
                  />
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#C6A15B] text-[#102544] text-sm font-extrabold hover:bg-[#b5904b] transition-colors"
                  >
                    <Send className="w-4 h-4" /> Register in Alumni Directory
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
