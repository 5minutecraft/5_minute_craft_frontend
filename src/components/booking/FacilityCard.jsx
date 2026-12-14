import { CheckCircle2, MapPin, Users } from 'lucide-react';
import { FALLBACK_IMAGE } from '../../utils/bookingHelpers';

export default function FacilityCard({
  facility,
  isSelected,
  isVerifiedStudent,
  onPreview,
  onSelect,
}) {
  return (
    <div
      onClick={() => onPreview(facility)}
      className={`group cursor-pointer rounded-2xl overflow-hidden border-2 bg-white transition-all duration-200 hover:shadow-lg flex flex-col justify-between ${
        isSelected
          ? 'border-[#164E43] ring-2 ring-[#164E43]/20 shadow-md'
          : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      <div>
        <div className="relative h-44 overflow-hidden bg-slate-100">
          <img
            src={facility.imageUrl}
            alt={facility.name}
            onError={(e) => {
              e.currentTarget.src = FALLBACK_IMAGE;
            }}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {facility.highlightTag && (
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur text-[11px] font-semibold text-[#164E43] shadow-sm">
              {facility.highlightTag}
            </span>
          )}
          {isSelected && (
            <span className="absolute top-3 right-3 bg-[#164E43] text-white p-1 rounded-full shadow-md">
              <CheckCircle2 className="w-4 h-4" />
            </span>
          )}
        </div>

        <div className="p-5 space-y-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
              {facility.category}
            </span>
            <h3 className="text-base font-bold text-slate-900 mt-0.5">{facility.name}</h3>
            <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
              {facility.description}
            </p>
          </div>

          <div className="space-y-1.5 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate">{facility.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>Max. {facility.capacity} participanți</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold text-slate-900">
            {facility.pricePerSession} RON{' '}
            <span className="text-[10px] text-slate-400 font-normal">
              / {facility.slotDurationMinutes}m
            </span>
          </span>
          {isVerifiedStudent && (
            <span className="block text-[10px] font-semibold text-emerald-700">
              {(facility.pricePerSession * 0.8).toFixed(0)} RON cu reducere student
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(facility);
          }}
          className={`text-xs font-semibold px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
            isSelected
              ? 'bg-[#164E43] text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-[#164E43] hover:text-white'
          }`}
        >
          {isSelected ? 'Selectat' : 'Alege'}
        </button>
      </div>
    </div>
  );
}
