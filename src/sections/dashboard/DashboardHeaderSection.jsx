import { Plus, ShieldCheck } from 'lucide-react';

export default function DashboardHeaderSection({ user, onNewBooking }) {
  const firstName = user?.FirstName ?? user?.firstName ?? user?.first_name ?? '';
  const isVerifiedStudent = Boolean(
    user?.IsVerifiedStudent ?? user?.isVerifiedStudent ?? user?.IsStudent ?? false,
  );

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-800">
          <span>Contul meu</span>
          <span>•</span>
          <span>Complex Sportiv Universitar</span>
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mt-1">
          {firstName ? `Salut, ${firstName}!` : 'Rezervările mele'}
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Gestionează sesiunile tale sportive, verifică statusul aprobărilor
          și modifică programările.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {isVerifiedStudent && (
          <div className="text-xs font-semibold px-3 py-2 rounded-xl bg-emerald-50 text-[#164E43] border border-emerald-200 inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Student verificat (-20%)</span>
          </div>
        )}

        <button
          type="button"
          onClick={onNewBooking}
          className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl bg-[#164E43] hover:bg-[#123e35] text-white transition-colors shadow-sm cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Rezervă un teren</span>
        </button>
      </div>
    </div>
  );
}
