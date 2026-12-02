import { useState, type FormEvent } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { ACADEMIC_PROGRAMS } from '../data/programsData';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  program: string;
  city: string;
  qualification: string;
  message: string;
}

const INITIAL_STATE: FormState = {
  fullName: '',
  email: '',
  phone: '',
  program: ACADEMIC_PROGRAMS[0].title,
  city: '',
  qualification: '10+2 / HSC Appearing or Passed',
  message: '',
};

export function AdmissionEnquiryForm({ compact = false }: { compact?: boolean }) {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (form.fullName.trim().length < 3) {
      nextErrors.fullName = 'Please enter the applicant’s full name (min. 3 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s()-]{8,15}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (form.city.trim().length < 2) {
      nextErrors.city = 'Please enter your city or state.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const refId = `CREA-ENQ-${Math.floor(100000 + Math.random() * 899999)}`;
    setSubmittedRef(refId);
  };

  if (submittedRef) {
    return (
      <div className="bg-[#F3F6FA] border border-[#234F85]/30 rounded-xl p-6 sm:p-8 text-center">
        <div className="w-12 h-12 rounded-full bg-[#102544] text-[#C6A15B] flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-[#102544]">Admission Enquiry Recorded</h3>
        <p className="text-sm text-slate-600 mt-2 max-w-md mx-auto">
          Thank you, <span className="font-semibold text-[#102544]">{form.fullName}</span>. Our Admissions Counsellor will contact you at{' '}
          <span className="font-semibold text-[#102544]">{form.email}</span> regarding{' '}
          <span className="font-semibold text-[#234F85]">{form.program}</span>.
        </p>
        <div className="mt-4 inline-block px-4 py-2 rounded-lg bg-white border border-slate-200 text-xs font-mono font-bold text-[#102544]">
          Reference ID: {submittedRef}
        </div>
        <div className="mt-5">
          <button
            type="button"
            onClick={() => {
              setForm(INITIAL_STATE);
              setSubmittedRef(null);
            }}
            className="text-xs font-bold text-[#234F85] hover:underline"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-4`}>
        <div>
          <label htmlFor="adm-name" className="block text-xs font-bold uppercase tracking-wider text-[#102544] mb-1.5">
            Applicant Full Name *
          </label>
          <input
            id="adm-name"
            type="text"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="e.g., Ananya Sharma"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#102544] focus:outline-none focus:border-[#234F85]"
          />
          {errors.fullName && <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="adm-email" className="block text-xs font-bold uppercase tracking-wider text-[#102544] mb-1.5">
            Email Address *
          </label>
          <input
            id="adm-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@example.com"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#102544] focus:outline-none focus:border-[#234F85]"
          />
          {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="adm-phone" className="block text-xs font-bold uppercase tracking-wider text-[#102544] mb-1.5">
            Mobile Number *
          </label>
          <input
            id="adm-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98XXXXXXXX"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#102544] focus:outline-none focus:border-[#234F85]"
          />
          {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="adm-city" className="block text-xs font-bold uppercase tracking-wider text-[#102544] mb-1.5">
            City & State *
          </label>
          <input
            id="adm-city"
            type="text"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            placeholder="e.g., Pune, Maharashtra"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#102544] focus:outline-none focus:border-[#234F85]"
          />
          {errors.city && <p className="text-xs text-red-600 mt-1">{errors.city}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="adm-program" className="block text-xs font-bold uppercase tracking-wider text-[#102544] mb-1.5">
            Program of Interest *
          </label>
          <select
            id="adm-program"
            value={form.program}
            onChange={(e) => setForm({ ...form, program: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#102544] focus:outline-none focus:border-[#234F85]"
          >
            {ACADEMIC_PROGRAMS.map((p) => (
              <option key={p.id} value={p.title}>
                {p.title} ({p.level})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="adm-qual" className="block text-xs font-bold uppercase tracking-wider text-[#102544] mb-1.5">
            Current Academic Qualification
          </label>
          <select
            id="adm-qual"
            value={form.qualification}
            onChange={(e) => setForm({ ...form, qualification: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#102544] focus:outline-none focus:border-[#234F85]"
          >
            <option>10+2 / HSC Appearing or Passed</option>
            <option>Diploma in Engineering (Lateral Entry)</option>
            <option>B.Tech / B.E. / B.Sc. Graduate</option>
            <option>Postgraduate Seeking Ph.D.</option>
          </select>
        </div>
      </div>

      {!compact && (
        <div>
          <label htmlFor="adm-msg" className="block text-xs font-bold uppercase tracking-wider text-[#102544] mb-1.5">
            Questions / Entrance Score Details (Optional)
          </label>
          <textarea
            id="adm-msg"
            rows={3}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Share your JEE / CET / GATE / CAT score or queries regarding scholarships, hostel, or campus visits..."
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#102544] focus:outline-none focus:border-[#234F85]"
          />
        </div>
      )}

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#102544] hover:bg-[#234F85] text-white text-sm font-bold transition-colors"
      >
        <Send className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
        Submit Admission Enquiry
      </button>
    </form>
  );
}
