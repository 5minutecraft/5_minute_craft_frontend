import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { formatRomanianDate } from '../../utils/bookingHelpers';

export default function BookingSummaryCard({
  facility,
  selectedDate,
  selectedSlot,
  participantsCount,
  onChangeParticipants,
  isVerifiedStudent,
  isEditing,
  saving,
  bookingResult,
  error,
  onSubmit,
  onGoDashboard,
}) {
  const basePrice = facility.pricePerSession;
  const discountAmount = isVerifiedStudent ? Math.round(basePrice * 0.2 * 100) / 100 : 0;
  const finalPrice = Math.max(0, Math.round((basePrice - discountAmount) * 100) / 100);

  return (
    <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5 lg:sticky lg:top-6">
      <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
        Sumar Rezervare
      </h3>

      <div className="space-y-3 text-xs">
        <div className="flex justify-between gap-3 py-1 border-b border-slate-50">
          <span className="text-slate-500">Teren selectat:</span>
          <span className="font-semibold text-slate-800 text-right">{facility.name}</span>
        </div>
        <div className="flex justify-between gap-3 py-1 border-b border-slate-50">
          <span className="text-slate-500">Locație:</span>
          <span className="font-semibold text-slate-800 text-right">{facility.location}</span>
        </div>
        <div className="flex justify-between gap-3 py-1 border-b border-slate-50">
          <span className="text-slate-500">Data:</span>
          <span className="font-semibold text-slate-800 text-right">
            {formatRomanianDate(selectedDate)}
          </span>
        </div>
        <div className="flex justify-between gap-3 py-1 border-b border-slate-50">
          <span className="text-slate-500">Interval orar:</span>
          <span className="font-semibold text-[#164E43]">{selectedSlot || 'Neselectat'}</span>
        </div>
      </div>

      <form onSubmit={onSubmit} className="space-y-4 pt-1">
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Număr estimat participanți (max. {facility.capacity})
          </label>
          <input
            type="number"
            min="1"
            max={facility.capacity}
            required
            value={participantsCount}
            onChange={(e) => onChangeParticipants(e.target.value)}
            className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#164E43]/20 focus:border-[#164E43]"
          />
        </div>

        <div className="pt-3 border-t border-slate-100 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Tarif standard:</span>
            <span className={isVerifiedStudent ? 'line-through text-slate-400' : 'font-semibold text-slate-800'}>
              {basePrice} RON
            </span>
          </div>

          {isVerifiedStudent && (
            <div className="flex items-center justify-between text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1.5 rounded-lg">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" /> Reducere student (-20%)
              </span>
              <span className="font-semibold">-{discountAmount} RON</span>
            </div>
          )}

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-medium text-slate-700">Total de plată:</span>
            <span className="text-lg font-bold text-[#164E43]">{finalPrice} RON</span>
          </div>
        </div>

        {bookingResult && (
          <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900 space-y-2.5">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                {bookingResult.requiresApproval
                  ? 'Rezervarea a fost înregistrată și așteaptă aprobarea administratorului.'
                  : 'Rezervarea ta este confirmată! Te așteptăm la teren.'}
              </span>
            </div>
            <button
              type="button"
              onClick={onGoDashboard}
              className="w-full py-1.5 px-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-center transition-colors cursor-pointer"
            >
              Vezi în Panoul de control
            </button>
          </div>
        )}

        {error && (
          <div role="alert" className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={saving || !facility.id || !selectedSlot}
          className="w-full bg-[#164E43] hover:bg-[#123e35] disabled:opacity-60 text-white py-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
        >
          <span>
            {saving
              ? 'Se salvează...'
              : isEditing
                ? 'Salvează modificările'
                : 'Confirmă Rezervarea'}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
