import { ArrowRight, Calendar, Clock, MapPin, Pencil, Sparkles, Users } from 'lucide-react';
import { FALLBACK_IMAGE, STATUS_META } from '../../utils/dashboardHelpers';

export default function NextReservationBanner({ reservation, onEdit, onNewBooking }) {
  if (!reservation) {
    return (
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Nicio sesiune programată
          </span>
          <h2 className="text-lg font-bold text-slate-900">
            Pregătit pentru următorul meci sau antrenament?
          </h2>
          <p className="text-xs text-slate-500">
            Nu ai nicio rezervare viitoare activă.
            Alege un teren și blochează-ți intervalul preferat.
          </p>
        </div>

        <button
          type="button"
          onClick={onNewBooking}
          className="inline-flex items-center gap-2 bg-[#164E43] hover:bg-[#123e35] text-white text-xs font-semibold px-5 py-3 rounded-xl shadow-sm transition-colors shrink-0 cursor-pointer"
        >
          <span>Rezervă acum</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  const statusMeta = STATUS_META[reservation.status] ?? STATUS_META.asteptare;

  return (
    <div className="bg-[#164E43] text-white rounded-3xl shadow-lg relative overflow-hidden">
      {/* Right-aligned facility image blended smoothly into the dark green background */}
      <div className="hidden md:block absolute inset-y-0 right-0 w-2/5 pointer-events-none">
        <img
          src={reservation.imageUrl}
          alt={reservation.facility}
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
          className="w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#164E43] via-[#164E43]/70 to-transparent" />
      </div>

      <div className="relative z-10 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full bg-white/15 text-emerald-200 text-[11px] font-semibold uppercase tracking-wider">
              Următoarea ta sesiune
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/95 text-slate-900 text-[11px] font-semibold inline-flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${statusMeta.dotClass}`} />
              {statusMeta.label}
            </span>
            <span className="font-mono text-[11px] text-emerald-200/80">
              {reservation.code}
            </span>
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-tight">{reservation.facility}</h2>
            <p className="text-xs text-emerald-100/80 mt-0.5">{reservation.category}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-emerald-50">
            <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-xs px-3 py-1.5 rounded-xl">
              <Calendar className="w-3.5 h-3.5 text-emerald-300" />
              {reservation.dateLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-xs px-3 py-1.5 rounded-xl">
              <Clock className="w-3.5 h-3.5 text-emerald-300" />
              {reservation.time}
            </span>
            {reservation.location && (
              <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-xs px-3 py-1.5 rounded-xl">
                <MapPin className="w-3.5 h-3.5 text-emerald-300" />
                {reservation.location}
              </span>
            )}
            {reservation.participantsCount && (
              <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-xs px-3 py-1.5 rounded-xl">
                <Users className="w-3.5 h-3.5 text-emerald-300" />
                {reservation.participantsCount} participanți
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onEdit(reservation)}
            className="inline-flex items-center gap-2 bg-white text-[#164E43] hover:bg-emerald-50 text-xs font-semibold px-4 py-2.5 rounded-xl shadow-md transition-colors cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5" />
            <span>Modifică ora / data</span>
          </button>
        </div>
      </div>
    </div>
  );
}
