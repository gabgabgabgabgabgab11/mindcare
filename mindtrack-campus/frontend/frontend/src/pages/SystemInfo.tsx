import {
  Shield,
  FileText,
  Lock,
} from 'lucide-react';
import { Card } from '../components/Card';

export const SystemInfo = () => {
  return (
    <div className="admin-page flex flex-col gap-6 w-full max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-700">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">System & Privacy Information</h1>
            <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded border border-slate-200 dark:border-slate-700">
              How MindCare Works
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Learn what the screenings mean, what information stays private, and what administrators can access.
          </p>
        </div>
      </div>

      {/* Clinical Assessment Instruments & Non-Configurable Thresholds */}
      <Card className="p-5 border border-slate-200 dark:border-slate-700 shadow-none bg-white dark:bg-slate-900">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-700">
          <FileText className="w-4 h-4 text-brand-600 dark:text-brand-300" />
          <h2 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
            Screening Tools and What They Mean
          </h2>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 dark:text-slate-100">PHQ-9 (Depression Screening)</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  9 Items
                </span>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                Patient Health Questionnaire-9 (Kroenke, Spitzer, & Williams, 2001). Qualitative bands:
                Minimal (0–4), Mild (5–9), Moderate (10–14), Moderately Severe (15–19), Severe (20–27).
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-200 dark:border-slate-700 text-[10px] text-slate-500 dark:text-slate-400 font-medium">
              Reference: J Gen Intern Med. 2001 Sep; 16(9): 606–613.
            </div>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 dark:text-slate-100">GAD-7 (Anxiety Screening)</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  7 Items
                </span>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                Generalized Anxiety Disorder-7 (Spitzer, Kroenke, Williams, & Löwe, 2006). Qualitative bands:
                Minimal (0–4), Mild (5–9), Moderate (10–14), Severe (15–21).
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-200 dark:border-slate-700 text-[10px] text-slate-500 dark:text-slate-400 font-medium">
              Reference: Arch Intern Med. 2006 May 22; 166(10): 1092–1097.
            </div>
          </div>
        </div>

        <div className="mt-3 p-3 rounded-lg border border-amber-200 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/60 text-[11px] text-amber-900 dark:text-amber-300 leading-relaxed">
          <strong>About the score ranges:</strong> PHQ-9 and GAD-7 use published scoring ranges shown above. These ranges are fixed and cannot be changed here. Screening results can support reflection, but they are not a diagnosis.
        </div>
      </Card>

      {/* Consent Version & Privacy Governance */}
      <Card className="p-5 border border-slate-200 dark:border-slate-700 shadow-none bg-white dark:bg-slate-900">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-700">
          <Shield className="w-4 h-4 text-brand-600 dark:text-brand-300" />
          <h2 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
            Student Consent and Privacy
          </h2>
        </div>

        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <div className="text-slate-500 dark:text-slate-400 text-[11px]">Active Consent Agreement</div>
            <div className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">Version 1.0</div>
            <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
              Every student must review and sign the informed consent agreement before participating in
              assessments or check-ins. Consent may be withdrawn by students at any time via their profile settings.
            </p>
          </div>

          <div>
            <div className="text-slate-500 dark:text-slate-400 text-[11px]">What administrators can see</div>
            <div className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">Data Privacy Act (RA 10173)</div>
            <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
              Administrators cannot view individual screening answers, check-in notes, or journal entries. The wellness overview shows group summaries.
            </p>
          </div>
        </div>
      </Card>

      {/* Account Access and Administrator Responsibilities */}
      <Card className="p-5 border border-slate-200 dark:border-slate-700 shadow-none bg-white dark:bg-slate-900">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-brand-600 dark:text-brand-300" />
            <h2 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
              Accounts and Administrator Access
            </h2>
          </div>
          <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded">
            Secure Sign-in
          </span>
        </div>

        <p className="mt-3 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
          MindCare manages account sign-in and email verification securely. Administrators can manage campus resources, review community posts, and view audit activity; they do not have access to private student journals or individual screening answers.
        </p>

        {/* Roles overview */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100">Student Role</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
              Students can complete private check-ins and screenings, write journal entries, and share posts in the community wall.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100">Administrator Role</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
              Campus staff can manage resources, review community posts, and check system activity. They cannot read private student journal entries or answers.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};
