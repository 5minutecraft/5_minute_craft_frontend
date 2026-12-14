import { Info } from 'lucide-react';
import MonthCalendar from '../../components/booking/MonthCalendar';
import TimeSlotGrid from '../../components/booking/TimeSlotGrid';
import BookingSummaryCard from './BookingSummaryCard';

export default function ScheduleSection({
  sectionRef,
  facility,
  todayISO,
  selectedDate,
  onSelectDate,
  slots,
  selectedSlot,
  onSelectSlot,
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
  if (!facility) return null;

  return (
    <section ref={sectionRef} className="space-y-6 scroll-mt-8">
      <div>
        <span className="text-xs font-semibold tracking-wider text-emerald-800 uppercase">
          Pasul 2 & 3
        </span>
        <h2 className="text-2xl font-bold text-slate-900 mt-1">Alege data și intervalul orar.</h2>
        <p className="text-xs text-slate-500 mt-1">
          Programează sesiunea pentru <span className="font-semibold text-slate-700">{facility.name}</span>.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
          <MonthCalendar
            selectedDate={selectedDate}
            onSelectDate={onSelectDate}
            todayISO={todayISO}
          />

          <TimeSlotGrid
            facility={facility}
            slots={slots}
            selectedSlot={selectedSlot}
            onSelectSlot={onSelectSlot}
          />

          <div className="bg-[#EDF3F0] rounded-xl p-4 flex items-start gap-3 border border-emerald-100">
            <Info className="w-4 h-4 text-[#164E43] shrink-0 mt-0.5" />
            <div className="text-xs text-slate-600 leading-relaxed">
              <span className="font-semibold text-slate-900 block">Regulă de utilizare a terenurilor</span>
              Accesul este permis doar cu încălțăminte sport dedicată de interior/exterior
              și cu legitimația de student/cadru didactic validă pentru scanare la recepție.
              {facility.minNoticeHours > 0 && (
                <span className="block mt-1 font-medium text-emerald-900">
                  Notă: Această facilitate necesită rezervare cu cel puțin
                  {' '}{facility.minNoticeHours} ore în avans.
                </span>
              )}
            </div>
          </div>
        </div>

        <BookingSummaryCard
          facility={facility}
          selectedDate={selectedDate}
          selectedSlot={selectedSlot}
          participantsCount={participantsCount}
          onChangeParticipants={onChangeParticipants}
          isVerifiedStudent={isVerifiedStudent}
          isEditing={isEditing}
          saving={saving}
          bookingResult={bookingResult}
          error={error}
          onSubmit={onSubmit}
          onGoDashboard={onGoDashboard}
        />
      </div>
    </section>
  );
}
