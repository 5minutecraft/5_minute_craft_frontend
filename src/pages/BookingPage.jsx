import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { facilityApi, reservationApi } from '../services/api';
import BookingHeroSection from '../sections/booking/BookingHeroSection';
import FacilityGridSection from '../sections/booking/FacilityGridSection';
import ScheduleSection from '../sections/booking/ScheduleSection';
import {
  generateFacilitySlots,
  normalizeFacility,
  toISODate,
} from '../utils/bookingHelpers';

export default function BookingPage() {
  const { token, user } = useAuth();
  const navigate = useNavigate();
  const editing = useLocation().state?.reservation;

  const scheduleSectionRef = useRef(null);
  const todayISO = useMemo(() => toISODate(new Date()), []);

  const [facilities, setFacilities] = useState([]);
  const [loadingFacilities, setLoadingFacilities] = useState(true);
  const [selectedId, setSelectedId] = useState(editing?.FacilityID ?? null);
  const [selectedDate, setSelectedDate] = useState(editing?.ReservationDate ?? todayISO);
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(
    editing ? `${editing.TimeSlotStart.slice(0, 5)} - ${editing.TimeSlotEnd.slice(0, 5)}` : '',
  );
  const [participantsCount, setParticipantsCount] = useState(editing?.EstimatedParticipants ?? 2);
  const [bookingResult, setBookingResult] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const isVerifiedStudent = Boolean(
    user?.IsVerifiedStudent ?? user?.isVerifiedStudent ?? user?.IsStudent ?? false,
  );

  useEffect(() => {
    setLoadingFacilities(true);
    facilityApi
      .list()
      .then((list) => setFacilities(list.map(normalizeFacility)))
      .catch((err) => setError(err.message))
      .finally(() => setLoadingFacilities(false));
  }, []);

  const selectedFacility = useMemo(
    () => facilities.find((f) => f.id === selectedId) ?? null,
    [facilities, selectedId],
  );

  useEffect(() => {
    if (!selectedFacility || !selectedDate) {
      setSlots([]);
      return;
    }

    const generated = generateFacilitySlots(selectedFacility, selectedDate);
    setSlots(generated);

    setSelectedSlot((prev) => {
      if (generated.some((s) => s.time === prev && s.available)) return prev;
      return generated.find((s) => s.available)?.time ?? '';
    });

    setParticipantsCount((prev) =>
      Math.min(Math.max(1, Number(prev) || 1), selectedFacility.capacity),
    );
  }, [selectedFacility, selectedDate]);

  const handleSelectFacility = (facility) => {
    setSelectedId(facility.id);
    setBookingResult(null);
    setError('');
    requestAnimationFrame(() => {
      scheduleSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleBookingConfirm = async (e) => {
    e.preventDefault();
    if (!selectedFacility || !selectedSlot) return;

    setError('');
    setBookingResult(null);
    setSaving(true);

    const [start, end] = selectedSlot.split(' - ');
    const payload = {
      facility_id: selectedFacility.id,
      reservation_date: selectedDate,
      time_slot_start: start,
      time_slot_end: end,
      estimated_participants: Number(participantsCount),
    };

    try {
      if (editing) {
        await reservationApi.update(editing.ReservationID, payload, token);
        navigate('/dashboard');
        return;
      }
      const created = await reservationApi.create(payload, token);
      setBookingResult({
        requiresApproval:
          created?.Status === 'PendingApproval' || selectedFacility.requiresApproval,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F8FAF9] text-slate-800 font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto w-full px-6 py-6 space-y-16">
        <BookingHeroSection />

        <FacilityGridSection
          facilities={facilities}
          loading={loadingFacilities}
          selectedId={selectedFacility?.id ?? null}
          isVerifiedStudent={isVerifiedStudent}
          onSelectFacility={handleSelectFacility}
        />

        <ScheduleSection
          sectionRef={scheduleSectionRef}
          facility={selectedFacility}
          todayISO={todayISO}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          slots={slots}
          selectedSlot={selectedSlot}
          onSelectSlot={setSelectedSlot}
          participantsCount={participantsCount}
          onChangeParticipants={setParticipantsCount}
          isVerifiedStudent={isVerifiedStudent}
          isEditing={Boolean(editing)}
          saving={saving}
          bookingResult={bookingResult}
          error={error}
          onSubmit={handleBookingConfirm}
          onGoDashboard={() => navigate('/dashboard')}
        />
      </main>

      <Footer />
    </div>
  );
}
