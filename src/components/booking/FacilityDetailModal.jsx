import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { FALLBACK_IMAGE } from '../../utils/bookingHelpers';

export default function FacilityDetailModal({
  facility,
  isVerifiedStudent,
  onClose,
  onConfirm,
}) {
  useEffect(() => {
    if (!facility) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [facility, onClose]);

  if (!facility) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="facility-modal-title"
        className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200"
      >
        <div className="relative h-56 bg-slate-100">
          <img
            src={facility.imageUrl}
            alt={facility.name}
            onError={(e) => {
              e.currentTarget.src = FALLBACK_IMAGE;
            }}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Închide"
            className="absolute top-3 right-3 bg-white/90 hover:bg-white text-slate-700 p-2 rounded-full shadow-md cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          {facility.highlightTag && (
            <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-white/95 text-xs font-semibold text-[#164E43] shadow-sm">
              {facility.highlightTag}
            </span>
          )}
        </div>

        <div className="p-6 space-y-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
              {facility.category}
            </span>
            <h3 id="facility-modal-title" className="text-xl font-bold text-slate-900 mt-0.5">
              {facility.name}
            </h3>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {facility.description}
          </p>

          <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <span className="text-slate-400 block">Locație</span>
              <span className="font-semibold text-slate-800 mt-0.5 block">{facility.location}</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <span className="text-slate-400 block">Capacitate maximă</span>
              <span className="font-semibold text-slate-800 mt-0.5 block">
                {facility.capacity} participanți
              </span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <span className="text-slate-400 block">Program zilnic</span>
              <span className="font-semibold text-slate-800 mt-0.5 block">
                {facility.openTime} – {facility.closeTime} ({facility.slotDurationMinutes} min)
              </span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <span className="text-slate-400 block">Tarif sesiune</span>
              <span className="font-semibold text-[#164E43] mt-0.5 block">
                {isVerifiedStudent
                  ? `${(facility.pricePerSession * 0.8).toFixed(0)} RON (Student -20%)`
                  : `${facility.pricePerSession} RON`}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Închide
            </button>
            <button
              type="button"
              onClick={() => onConfirm(facility)}
              className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#164E43] hover:bg-[#123e35] text-white flex items-center gap-2 shadow-sm cursor-pointer"
            >
              <span>Alege acest teren</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
