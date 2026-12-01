import { Card } from '../components/Card';
import { CompanionHeader } from '../components/CompanionHeader';

export const ProfessionalSupport = () => {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 pb-8 sm:gap-7">
      <CompanionHeader
        title="Professional Support"
        description="MindCare is a monitoring and peer support tool, not a replacement for professional therapy. If you need clinical support, please reach out to the certified campus professionals below."
      />

      <div className="flex flex-col gap-4 sm:gap-5">
        <Card className="overflow-hidden border border-slate-200 border-l-4 border-l-brand-500 p-4 shadow-sm dark:border-slate-800 dark:border-l-brand-400 sm:p-6">
          <h2 className="mb-2 text-lg font-bold leading-snug text-slate-900 dark:text-white sm:text-xl">Office of Student Services (OSS) — Guidance & Counseling</h2>
          <p className="mb-4 text-sm leading-6 text-slate-600 dark:text-slate-300 sm:text-base">
            Available for all enrolled PUP Santa Maria Campus students. Consultations and guidance sessions are confidential.
          </p>
          <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2 sm:gap-4">
            <div className="min-w-0">
              <p className="font-bold text-slate-800 dark:text-slate-200">Location</p>
              <p className="break-words leading-5 text-slate-600 dark:text-slate-300">PUP Santa Maria Campus, Student Affairs Office</p>
            </div>
            <div className="min-w-0">
              <p className="font-bold text-slate-800 dark:text-slate-200">Office hours</p>
              <p className="leading-5 text-slate-600 dark:text-slate-300">Monday – Friday: 8:00 AM – 5:00 PM</p>
            </div>
            <div className="min-w-0">
              <p className="font-bold text-slate-800 dark:text-slate-200">Campus email</p>
              <a href="mailto:santamaria@pup.edu.ph" className="break-all text-brand-700 hover:underline dark:text-brand-300">santamaria@pup.edu.ph</a>
            </div>
            <div className="min-w-0">
              <p className="font-bold text-slate-800 dark:text-slate-200">Campus support</p>
              <p className="font-medium text-brand-700 dark:text-brand-300">OSS Guidance Coordinator</p>
            </div>
          </div>
        </Card>

        <Card className="border border-rose-200 bg-rose-50 p-4 shadow-sm dark:border-rose-900/70 dark:bg-rose-950/30 sm:p-6">
          <h2 className="mb-2 text-lg font-bold text-rose-900 dark:text-rose-100">Need urgent support?</h2>
          <p className="mb-4 text-sm leading-6 text-rose-800 dark:text-rose-200">
            If you or someone you know is experiencing a crisis or needs immediate support, please reach out directly:
          </p>
          <div className="flex flex-col gap-3 text-sm">
            <p className="text-base font-bold leading-6 text-rose-950 dark:text-rose-100">
              National Center for Mental Health (NCMH) Crisis Hotline:
            </p>
            <div className="mt-1 flex flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap sm:items-center">
              <a href="tel:1553" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-rose-700 px-4 py-2.5 text-center text-sm font-bold text-white transition-colors hover:bg-rose-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950">
                📞 Call 1553 · Toll-free nationwide
              </a>
              <a href="tel:09178998727" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-rose-300 bg-white px-4 py-2.5 text-center text-sm font-bold text-rose-800 transition-colors hover:bg-rose-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 dark:border-rose-800 dark:bg-slate-900 dark:text-rose-200 dark:hover:bg-rose-950 dark:focus-visible:ring-offset-slate-950">
                📱 0917-899-USAP (8727)
              </a>
            </div>
          </div>
        </Card>

        <Card className="border border-teal-200 bg-teal-50/70 p-4 shadow-sm dark:border-teal-900/60 dark:bg-teal-950/20 sm:p-6">
          <h2 className="text-lg font-bold leading-snug text-teal-950 dark:text-teal-100">Mandala Narratives — inquiries and booking support</h2>
          <p className="mb-4 mt-2 text-sm leading-6 text-teal-900 dark:text-teal-200">Contact Mandala Narratives for general inquiries and booking support. Phone support is available Monday to Friday, 9:00 AM–6:00 PM.</p>
          <div className="flex flex-col gap-2 text-sm sm:flex-row sm:flex-wrap sm:gap-3">
            <a href="tel:+639686572308" className="inline-flex min-h-11 items-center justify-center rounded-xl bg-teal-800 px-4 py-2.5 text-center font-bold text-white hover:bg-teal-900">Call +63 968 657 2308</a>
            <a href="mailto:support@mandalanarratives.com" className="inline-flex min-h-11 items-center justify-center rounded-xl border border-teal-300 bg-white px-4 py-2.5 text-center font-bold text-teal-900 hover:bg-teal-100 dark:border-teal-800 dark:bg-slate-900 dark:text-teal-200 dark:hover:bg-teal-950">Email support</a>
            <a href="https://mandalanarratives.com/?gad_source=1&gad_campaignid=24023915179&gclid=Cj0KCQiA_P_XBhDvARIsALHjSUUKHv2dQaqaEzGeV-0YIOH8sPkAv6_muPUk5XUCgFQ1_y9B6XulcGgaAo9gEALw_wcB" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-xl border border-teal-300 bg-white px-4 py-2.5 text-center font-bold text-teal-900 hover:bg-teal-100 dark:border-teal-800 dark:bg-slate-900 dark:text-teal-200 dark:hover:bg-teal-950">Visit Mandala Narratives</a>
          </div>
          <p className="mt-3 text-xs text-teal-800 dark:text-teal-300">Email is for general inquiries and booking support. This contact is not presented as a 24/7 crisis hotline; for immediate crisis support, use the hotline options above.</p>
        </Card>
      </div>

    </div>
  );
};
