import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bell,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Download,
  FileCheck,
  GraduationCap,
  IndianRupee,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { AdmissionEnquiryForm } from '../components/AdmissionEnquiryForm';
import {
  ADMISSION_ANNOUNCEMENTS,
  ADMISSION_FAQS,
  APPLICATION_STEPS,
  FEE_STRUCTURE,
  IMPORTANT_DATES,
  REQUIRED_DOCUMENTS,
} from '../data/admissionsAndPlacementsData';
import { ACADEMIC_PROGRAMS } from '../data/programsData';
import { DOWNLOAD_RESOURCES } from '../data/newsNoticesDownloadsData';
import { triggerDocumentDownload } from '../utils/downloadHelper';
import { usePageSEO } from '../utils/seo';

export function AdmissionsPage() {
  usePageSEO(
    'Admissions Portal 2027–28',
    'Apply to Crea College: Admission announcements, available UG/PG/Ph.D. programs, eligibility, dates, fee structure, required documents, prospectus & FAQs.'
  );

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const prospectus = DOWNLOAD_RESOURCES[0];

  return (
    <div>
      <PageHeader
        eyebrow="Directorate of Admissions • Session 2027–28"
        title="Crea College Admissions Portal"
        description="Transparent, merit-driven admissions for Undergraduate (B.Tech, BBA Honors), Postgraduate (M.Tech, MBA, M.Sc.), and Doctoral (Ph.D.) scholars."
        breadcrumbs={[{ label: 'Admissions' }]}
        image="/images/hero-campus.jpg"
      />

      {/* 1. Admission Announcements & Prospectus Action */}
      <section className="py-12 bg-[#F3F6FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2.5">
              <Bell className="w-5 h-5 text-[#C6A15B]" />
              <h2 className="text-xl font-bold text-[#102544]">Latest Admission Announcements</h2>
            </div>
            <button
              type="button"
              onClick={() => triggerDocumentDownload('Crea-College-Prospectus-2027-28.html', prospectus.title, prospectus.documentBody)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#102544] hover:bg-[#234F85] text-white text-xs sm:text-sm font-bold transition-colors self-start md:self-auto"
            >
              <Download className="w-4 h-4 text-[#C6A15B]" />
              Download Official Prospectus (2027–28)
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ADMISSION_ANNOUNCEMENTS.map((ann) => (
              <div key={ann.id} className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#102544] text-[#C6A15B]">
                    {ann.badge}
                  </span>
                  <span className="text-xs text-slate-500">{ann.date}</span>
                </div>
                <h3 className="text-sm font-bold text-[#102544] leading-snug">{ann.title}</h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">{ann.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Available Programs & Eligibility Requirements */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-1">
                Programs & Eligibility
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#102544]">
                Available Programs & Entry Criteria
              </h2>
            </div>
            <Link to="/programs" className="text-sm font-bold text-[#234F85] hover:underline">
              Open Interactive Course Filter →
            </Link>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead className="bg-[#102544] text-white text-xs uppercase tracking-wider">
                <tr>
                  <th className="py-3.5 px-5">Program</th>
                  <th className="py-3.5 px-5">Level</th>
                  <th className="py-3.5 px-5">Duration</th>
                  <th className="py-3.5 px-5">Intake</th>
                  <th className="py-3.5 px-5">Eligibility Requirement</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {ACADEMIC_PROGRAMS.map((p) => (
                  <tr key={p.id} className="hover:bg-[#F3F6FA]">
                    <td className="py-3.5 px-5 font-bold text-[#102544]">{p.title}</td>
                    <td className="py-3.5 px-5">
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#F3F6FA] text-[#234F85]">
                        {p.level}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-slate-600">{p.duration}</td>
                    <td className="py-3.5 px-5 font-semibold text-[#102544]">{p.intake}</td>
                    <td className="py-3.5 px-5 text-xs text-slate-600 max-w-md">{p.eligibility}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3. Application Process & Important Dates */}
      <section className="py-14 bg-[#F3F6FA] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* 5-Step Process */}
          <div>
            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-1">Step-by-Step Guide</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#102544]">Application Process</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {APPLICATION_STEPS.map((s) => (
                <div key={s.step} className="bg-white rounded-xl border border-slate-200 p-5">
                  <div className="text-2xl font-extrabold text-[#C6A15B] mb-2">{s.step}</div>
                  <h3 className="text-sm font-bold text-[#102544] mb-1.5">{s.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{s.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Important Dates */}
          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <Calendar className="w-5 h-5 text-[#234F85]" />
              <h2 className="text-2xl font-bold text-[#102544]">Important Admission Dates (2027–28)</h2>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead className="bg-[#102544] text-white text-xs uppercase tracking-wider">
                  <tr>
                    <th className="py-3.5 px-5">Admission Milestone</th>
                    <th className="py-3.5 px-5">Undergraduate (B.Tech / BBA)</th>
                    <th className="py-3.5 px-5">Postgraduate (M.Tech / MBA / M.Sc.)</th>
                    <th className="py-3.5 px-5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {IMPORTANT_DATES.map((d) => (
                    <tr key={d.milestone} className="hover:bg-[#F3F6FA]">
                      <td className="py-3.5 px-5 font-bold text-[#102544]">{d.milestone}</td>
                      <td className="py-3.5 px-5 text-slate-700">{d.ugDate}</td>
                      <td className="py-3.5 px-5 text-slate-700">{d.pgDate}</td>
                      <td className="py-3.5 px-5">
                        <span
                          className={`text-xs font-bold px-2.5 py-0.5 rounded ${
                            d.status === 'Open'
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : 'bg-[#F3F6FA] text-[#234F85]'
                          }`}
                        >
                          {d.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Fee Structure & Required Documents */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <IndianRupee className="w-5 h-5 text-[#C6A15B]" />
              <h2 className="text-2xl sm:text-3xl font-bold text-[#102544]">Annual Fee Structure & Scholarships</h2>
            </div>
            <p className="text-sm text-slate-600 mb-6">
              Approved institutional fee schedule for Academic Year 2027–28. No hidden charges; installment & education loan documentation supported.
            </p>

            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead className="bg-[#102544] text-white text-xs uppercase tracking-wider">
                  <tr>
                    <th className="py-3.5 px-5">Program / Facility</th>
                    <th className="py-3.5 px-5">Tuition / Base</th>
                    <th className="py-3.5 px-5">Lab / Development / Dining</th>
                    <th className="py-3.5 px-5">Total Annual Fee</th>
                    <th className="py-3.5 px-5">Scholarship / Waiver Provision</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {FEE_STRUCTURE.map((row) => (
                    <tr key={row.program} className="hover:bg-[#F3F6FA]">
                      <td className="py-3.5 px-5 font-bold text-[#102544]">{row.program}</td>
                      <td className="py-3.5 px-5 text-slate-700">{row.tuitionPerYear}</td>
                      <td className="py-3.5 px-5 text-slate-700">{row.labAndDevFee}</td>
                      <td className="py-3.5 px-5 font-extrabold text-[#234F85]">{row.totalAnnual}</td>
                      <td className="py-3.5 px-5 text-xs text-slate-600">{row.scholarshipNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Required Documents + Enquiry Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 bg-[#F3F6FA] rounded-2xl border border-slate-200 p-6 sm:p-8">
              <div className="flex items-center gap-2.5 mb-4">
                <FileCheck className="w-5 h-5 text-[#234F85]" />
                <h2 className="text-xl font-bold text-[#102544]">Required Documents Checklist</h2>
              </div>
              <ul className="space-y-3 text-sm text-[#253247]">
                {REQUIRED_DOCUMENTS.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-5 border-t border-slate-200">
                <Link
                  to="/downloads"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#234F85] hover:underline"
                >
                  <GraduationCap className="w-4 h-4" /> Download Hostel & Affidavit Forms →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-1">
                Online Counselling Desk
              </p>
              <h2 className="text-2xl font-bold text-[#102544] mb-2">Online Admission Enquiry Form</h2>
              <p className="text-sm text-slate-600 mb-6">
                Have questions on entrance cutoffs, lateral entry, or scholarships? Our admissions team responds within 1 business day.
              </p>
              <AdmissionEnquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Frequently Asked Questions */}
      <section className="py-14 bg-[#F3F6FA] border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] mb-1">Helpdesk</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#102544]">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-3">
            {ADMISSION_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left font-bold text-sm sm:text-base text-[#102544] hover:bg-[#F3F6FA]/60 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={`w-4 h-4 shrink-0 text-[#234F85] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
