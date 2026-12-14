import { Calendar, CheckCircle2, Clock, XCircle } from 'lucide-react';

export default function UserStatsRow({ totalCount, confirmedCount, pendingCount, cancelledCount }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Total rezervări
          </span>
          <Calendar className="w-4 h-4 text-slate-400" />
        </div>
        <div className="mt-4 flex items-baseline gap-2">
          <span className="text-3xl font-bold text-slate-900 leading-none">
            {String(totalCount).padStart(2, '0')}
          </span>
          <span className="text-[11px] text-slate-500">istoric complet</span>
        </div>
      </div>

      <div className="bg-[#164E43] text-white border border-[#164E43] rounded-2xl p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
            Confirmate
          </span>
          <CheckCircle2 className="w-4 h-4 text-emerald-300" />
        </div>
        <div className="mt-4 flex items-baseline gap-2">
          <span className="text-3xl font-bold text-white leading-none">
            {String(confirmedCount).padStart(2, '0')}
          </span>
          <span className="text-[11px] text-emerald-200">gata de joc</span>
        </div>
      </div>

      <div className="bg-white border border-amber-200 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-700">
            În așteptare
          </span>
          <Clock className="w-4 h-4 text-amber-500" />
        </div>
        <div className="mt-4 flex items-baseline gap-2">
          <span className="text-3xl font-bold text-amber-900 leading-none">
            {String(pendingCount).padStart(2, '0')}
          </span>
          <span className="text-[11px] text-amber-700">la verificare</span>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Anulate
          </span>
          <XCircle className="w-4 h-4 text-rose-400" />
        </div>
        <div className="mt-4 flex items-baseline gap-2">
          <span className="text-3xl font-bold text-slate-900 leading-none">
            {String(cancelledCount).padStart(2, '0')}
          </span>
          <span className="text-[11px] text-slate-500">sesiuni renunțate</span>
        </div>
      </div>
    </div>
  );
}
