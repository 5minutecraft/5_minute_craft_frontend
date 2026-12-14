import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  DAY_NAMES_SHORT,
  MONTHS_FULL,
  parseISODate,
  toISODate,
} from '../../utils/bookingHelpers';

export default function MonthCalendar({ selectedDate, onSelectDate, todayISO }) {
  const [calendarMonth, setCalendarMonth] = useState(() => {
    const d = parseISODate(selectedDate || todayISO);
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });

  const calendarDays = useMemo(() => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const startOffset = (new Date(year, month, 1).getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells = Array(startOffset).fill(null);
    for (let day = 1; day <= daysInMonth; day += 1) {
      const iso = toISODate(new Date(year, month, day));
      cells.push({
        day,
        iso,
        isPast: iso < todayISO,
        isToday: iso === todayISO,
      });
    }
    return cells;
  }, [calendarMonth, todayISO]);

  const canGoPrevMonth = useMemo(() => {
    const today = parseISODate(todayISO);
    return (
      calendarMonth.getFullYear() > today.getFullYear() ||
      (calendarMonth.getFullYear() === today.getFullYear() &&
        calendarMonth.getMonth() > today.getMonth())
    );
  }, [calendarMonth, todayISO]);

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
          Data rezervării
        </label>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!canGoPrevMonth}
            onClick={() =>
              setCalendarMonth((m) => new Date(m.getFullYear(), m.getMonth() - 1, 1))
            }
            aria-label="Luna anterioară"
            className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 text-slate-600" />
          </button>
          <span className="text-xs font-bold text-slate-900 min-w-[120px] text-center">
            {MONTHS_FULL[calendarMonth.getMonth()]} {calendarMonth.getFullYear()}
          </span>
          <button
            type="button"
            onClick={() =>
              setCalendarMonth((m) => new Date(m.getFullYear(), m.getMonth() + 1, 1))
            }
            aria-label="Luna următoare"
            className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 text-slate-600" />
          </button>
        </div>
      </div>

      <div className="border border-slate-200 rounded-xl p-3 bg-slate-50/40">
        <div className="grid grid-cols-7 gap-1 mb-1">
          {DAY_NAMES_SHORT.map((dayName) => (
            <div
              key={dayName}
              className="text-center text-[11px] font-semibold text-slate-400 py-1"
            >
              {dayName}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((cell, idx) => {
            if (!cell) return <div key={`empty-${idx}`} className="h-10" />;
            const isSelected = selectedDate === cell.iso;
            return (
              <button
                key={cell.iso}
                type="button"
                disabled={cell.isPast}
                onClick={() => onSelectDate(cell.iso)}
                className={`h-10 rounded-lg text-xs font-semibold transition-all relative flex items-center justify-center ${
                  cell.isPast
                    ? 'text-slate-300 cursor-not-allowed'
                    : isSelected
                      ? 'bg-[#164E43] text-white shadow-sm cursor-pointer'
                      : cell.isToday
                        ? 'bg-emerald-50 text-[#164E43] border border-emerald-200 hover:bg-emerald-100 cursor-pointer'
                        : 'bg-white text-slate-700 hover:border-[#164E43] border border-transparent cursor-pointer'
                }`}
              >
                {cell.day}
                {cell.isToday && !isSelected && (
                  <span className="absolute bottom-1 w-1 h-1 rounded-full bg-[#164E43]" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
