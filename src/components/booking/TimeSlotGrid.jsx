import { Clock } from 'lucide-react';

export default function TimeSlotGrid({ facility, slots, selectedSlot, onSelectSlot }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
          Intervale orare ({facility.openTime} – {facility.closeTime})
        </label>
        <span className="text-[11px] text-slate-500">
          Durată sesiune: {facility.slotDurationMinutes} min
        </span>
      </div>

      {slots.length === 0 ? (
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-500 text-center">
          Nu există intervale disponibile pentru această zi.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {slots.map((slot) => {
            const isSelected = selectedSlot === slot.time;
            return (
              <button
                key={slot.time}
                disabled={!slot.available}
                type="button"
                onClick={() => onSelectSlot(slot.time)}
                className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1 ${
                  !slot.available
                    ? 'bg-slate-50 border-slate-200 text-slate-300 cursor-not-allowed line-through'
                    : isSelected
                      ? 'border-[#164E43] bg-[#164E43] text-white shadow-sm cursor-pointer'
                      : 'border-slate-200 hover:border-[#164E43] text-slate-800 cursor-pointer'
                }`}
              >
                <Clock className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-slate-400'}`} />
                <span className="text-xs font-bold">{slot.time}</span>
                <span className={`text-[10px] ${isSelected ? 'text-emerald-100' : 'text-slate-400'}`}>
                  {slot.reason}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
