import { Calendar, Clock, MapPin, Pencil, Trash2, Users } from 'lucide-react';
import { FALLBACK_IMAGE, STATUS_META } from '../../utils/dashboardHelpers';

export default function UserReservationCard({ reservation, onEdit, onCancel }) {
  const statusMeta = STATUS_META[reservation.status] ?? STATUS_META.asteptare;
  const canModify = reservation.status !== 'anulat' && !reservation.isPast;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4">
      <div className="space-y-3">
        {/* Top row: Thumbnail + Title & Status */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <img
              src={reservation.imageUrl}
              alt={reservation.facility}
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
              className="w-14 h-14 rounded-xl object-cover bg-slate-100 border border-slate-200/80 shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 truncate">
                  {reservation.category}
                </span>
                <span className="text-slate-300">•</span>
                <span className="font-mono text-[11px] font-medium text-slate-400 shrink-0">
                  {reservation.code}
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900 mt-0.5 truncate">
                {reservation.facility}
              </h3>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border shrink-0 ${statusMeta.badgeClass}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${statusMeta.dotClass}`} />
            {statusMeta.label}
          </span>
        </div>

        {/* Date, Time & Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs text-slate-600">
          <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-xl">
            <Calendar className="w-3.5 h-3.5 text-[#164E43] shrink-0" />
            <span className="font-medium text-slate-800">{reservation.dateLabel}</span>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-xl">
            <Clock className="w-3.5 h-3.5 text-[#164E43] shrink-0" />
            <span className="font-medium text-slate-800">{reservation.time}</span>
          </div>
          {reservation.location && (
            <div className="flex items-center gap-2 text-slate-500 px-1">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate">{reservation.location}</span>
            </div>
          )}
          {reservation.participantsCount && (
            <div className="flex items-center gap-2 text-slate-500 px-1">
              <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>{reservation.participantsCount} participanți</span>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Footer: Price + Actions */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
        <div className="text-xs">
          {reservation.finalPrice !== null ? (
            <span className="font-bold text-slate-900">{reservation.finalPrice} RON</span>
          ) : (
            <span className="text-slate-400">
              {reservation.isPast ? 'Sesiune încheiată' : 'Tarif standard / student'}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {canModify && (
            <button
              type="button"
              onClick={() => onEdit(reservation)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-[#164E43] hover:text-white transition-colors cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Modifică</span>
            </button>
          )}
          {reservation.status !== 'anulat' && !reservation.isPast && (
            <button
              type="button"
              onClick={() => onCancel(reservation)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-600 hover:text-white transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Anulează</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
