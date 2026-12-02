import { useState, type FormEvent } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle2, Send } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { INSTITUTION_INFO } from '../data/siteData';
import { DEPARTMENTS } from '../data/departmentsData';
import { usePageSEO } from '../utils/seo';

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  department: string;
  subject: string;
  message: string;
}

const INITIAL_CONTACT: ContactFormState = {
  name: '',
  email: '',
  phone: '',
  department: 'Admissions Office',
  subject: '',
  message: '',
};

export function ContactPage() {
  usePageSEO(
    'Contact Us',
    'Contact Crea College: Campus address, admissions desk, registrar email, department extensions, campus layout map, and online inquiry form.'
  );

  const [form, setForm] = useState<ContactFormState>(INITIAL_CONTACT);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [ticketId, setTicketId] = useState<string | null>(null);

  const validate = (): boolean => {
    const errs: Partial<Record<keyof ContactFormState, string>> = {};
    if (form.name.trim().length < 2) errs.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = 'Please enter a valid email address.';
    if (!/^[+\d\s()-]{8,15}$/.test(form.phone.trim())) errs.phone = 'Please enter a valid contact phone number.';
    if (form.subject.trim().length < 4) errs.subject = 'Please specify a brief subject.';
    if (form.message.trim().length < 10) errs.message = 'Please enter a message (at least 10 characters).';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setTicketId(`CREA-MSG-${Math.floor(10000 + Math.random() * 89999)}`);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Campus Directory & Helpdesk"
        title="Contact Crea College"
        description="Reach our Admissions Office, Registrar, Training & Placement Cell, or individual academic departments, or schedule a guided campus tour."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="py-14 lg:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Info & Map */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 sm:p-7 rounded-2xl bg-[#102544] text-white space-y-5">
                <h2 className="text-xl font-bold text-white">Institutional Contact Details</h2>
                <div className="space-y-4 text-sm text-slate-200">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white">Main Campus Address</div>
                      <p className="text-slate-300">{INSTITUTION_INFO.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white">Telephone Helplines</div>
                      <p className="text-slate-300">Admissions: {INSTITUTION_INFO.admissionsPhone}</p>
                      <p className="text-slate-300">Registrar & General: {INSTITUTION_INFO.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white">Official Email</div>
                      <p className="text-slate-300">{INSTITUTION_INFO.admissionsEmail}</p>
                      <p className="text-slate-300">{INSTITUTION_INFO.email}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white">Visiting Hours</div>
                      <p className="text-slate-300">{INSTITUTION_INFO.officeHours}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Clean Architectural Campus Wayfinding Map SVG */}
              <div className="rounded-2xl border border-slate-200 bg-[#F3F6FA] p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#234F85] mb-3">
                  Campus Precinct Map (Sector 14, Academic Avenue)
                </div>
                <svg viewBox="0 0 400 220" className="w-full rounded-xl border border-slate-200 bg-white" role="img" aria-label="Crea College Campus Precinct Schematic Map">
                  <rect width="400" height="220" fill="#F8FAFC" />
                  <path d="M0 190 H400" stroke="#CBD5E1" strokeWidth="14" />
                  <text x="200" y="194" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="bold">ACADEMIC AVENUE (MAIN ENTRY GATE)</text>
                  <rect x="28" y="30" width="95" height="60" rx="6" fill="#102544" />
                  <text x="75" y="58" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">BLOCK A</text>
                  <text x="75" y="71" textAnchor="middle" fill="#C6A15B" fontSize="7.5">Computing & IT</text>
                  <rect x="145" y="25" width="110" height="65" rx="6" fill="#234F85" />
                  <text x="200" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">CENTRAL LIBRARY</text>
                  <text x="200" y="67" textAnchor="middle" fill="#E2E8F0" fontSize="7.5">& Admin Core</text>
                  <rect x="275" y="30" width="95" height="60" rx="6" fill="#102544" />
                  <text x="322" y="58" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">INNOVATION</text>
                  <text x="322" y="71" textAnchor="middle" fill="#C6A15B" fontSize="7.5">Tower & Labs</text>
                  <rect x="45" y="112" width="140" height="52" rx="6" fill="#E2E8F0" stroke="#94A3B8" />
                  <text x="115" y="137" textAnchor="middle" fill="#102544" fontSize="9" fontWeight="bold">BLOCK B & C (MECH / CIVIL)</text>
                  <text x="115" y="150" textAnchor="middle" fill="#475569" fontSize="7.5">ENTC & Heavy Structures</text>
                  <rect x="215" y="112" width="145" height="52" rx="6" fill="#E2E8F0" stroke="#94A3B8" />
                  <text x="287" y="137" textAnchor="middle" fill="#102544" fontSize="9" fontWeight="bold">AUDITORIUM & SPORTS</text>
                  <text x="287" y="150" textAnchor="middle" fill="#475569" fontSize="7.5">Hostels North Precinct</text>
                </svg>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-1">Write to Us</p>
              <h2 className="text-2xl font-bold text-[#102544] mb-2">Send a Message or Schedule a Visit</h2>
              <p className="text-sm text-slate-600 mb-6">
                All fields marked with * are validated before submission. Your inquiry is routed directly to the selected institutional office.
              </p>

              {ticketId ? (
                <div className="p-8 rounded-xl bg-[#F3F6FA] border border-[#234F85]/30 text-center">
                  <CheckCircle2 className="w-10 h-10 text-[#102544] mx-auto mb-3" />
                  <h3 className="text-xl font-bold text-[#102544]">Message Received</h3>
                  <p className="text-sm text-slate-600 mt-2">
                    Thank you, <strong>{form.name}</strong>. Your inquiry to <strong>{form.department}</strong> has been logged.
                  </p>
                  <div className="mt-4 inline-block px-4 py-1.5 rounded bg-white border border-slate-200 text-xs font-mono font-bold text-[#102544]">
                    Ticket ID: {ticketId}
                  </div>
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_CONTACT);
                        setTicketId(null);
                      }}
                      className="text-xs font-bold text-[#234F85] hover:underline"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-name" className="block text-xs font-bold uppercase tracking-wider text-[#102544] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#102544] focus:outline-none focus:border-[#234F85]"
                      />
                      {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="c-email" className="block text-xs font-bold uppercase tracking-wider text-[#102544] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#102544] focus:outline-none focus:border-[#234F85]"
                      />
                      {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-phone" className="block text-xs font-bold uppercase tracking-wider text-[#102544] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#102544] focus:outline-none focus:border-[#234F85]"
                      />
                      {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                    </div>
                    <div>
                      <label htmlFor="c-dept" className="block text-xs font-bold uppercase tracking-wider text-[#102544] mb-1.5">
                        Target Office / Department
                      </label>
                      <select
                        id="c-dept"
                        value={form.department}
                        onChange={(e) => setForm({ ...form, department: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#102544] focus:outline-none focus:border-[#234F85]"
                      >
                        <option>Admissions Office</option>
                        <option>Registrar & Academic Records</option>
                        <option>Training & Placement Cell</option>
                        <option>Research & Innovation Office</option>
                        {DEPARTMENTS.map((d) => (
                          <option key={d.slug}>{d.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-subject" className="block text-xs font-bold uppercase tracking-wider text-[#102544] mb-1.5">
                      Subject *
                    </label>
                    <input
                      id="c-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="e.g., Request for Guided Campus Tour / Transcript Verification"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#102544] focus:outline-none focus:border-[#234F85]"
                    />
                    {errors.subject && <p className="text-xs text-red-600 mt-1">{errors.subject}</p>}
                  </div>

                  <div>
                    <label htmlFor="c-msg" className="block text-xs font-bold uppercase tracking-wider text-[#102544] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="c-msg"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#102544] focus:outline-none focus:border-[#234F85]"
                    />
                    {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#102544] hover:bg-[#234F85] text-white text-sm font-bold transition-colors"
                  >
                    <Send className="w-4 h-4 text-[#C6A15B]" /> Submit Inquiry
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
