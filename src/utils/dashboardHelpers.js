import { FALLBACK_IMAGE } from './bookingHelpers';

export { FALLBACK_IMAGE };

export const STATUS_GROUP = {
  PendingApproval: 'asteptare',
  Approved: 'confirmat',
  Confirmed: 'confirmat',
  Completed: 'confirmat',
  Rejected: 'anulat',
  Canceled: 'anulat',
};

export const STATUS_META = {
  confirmat: {
    label: 'Confirmată',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dotClass: 'bg-emerald-600',
  },
  asteptare: {
    label: 'În așteptarea aprobării',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    dotClass: 'bg-amber-500 animate-pulse',
  },
  anulat: {
    label: 'Anulată',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
    dotClass: 'bg-rose-500',
  },
};

export function normalizeReservation(r) {
  const startTime = r.TimeSlotStart.slice(0, 5);
  const endTime = r.TimeSlotEnd.slice(0, 5);
  const startDateTime = new Date(`${r.ReservationDate}T${startTime}:00`);
  const status = STATUS_GROUP[r.Status] ?? 'asteptare';
  const isPast = startDateTime < new Date() || r.Status === 'Completed';

  return {
    id: r.ReservationID,
    code: `REZ-${r.ReservationID.slice(0, 8).toUpperCase()}`,
    facility: r.facility_name ?? 'Teren sportiv',
    category: r.facility_category ?? 'Bază Sportivă',
    location: r.facility_location ?? null,
    imageUrl:
      r.facility_image_url ??
      r.FacilityImageUrl ??
      r.facility?.ImageUrl ??
      FALLBACK_IMAGE,
    rawDate: r.ReservationDate,
    dateLabel: new Date(`${r.ReservationDate}T00:00`).toLocaleDateString('ro-RO', {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }),
    time: `${startTime} - ${endTime}`,
    startDateTime,
    status,
    isPast,
    participantsCount: r.ParticipantsCount ?? r.participants_count ?? null,
    finalPrice: r.FinalPrice ?? r.final_price ?? null,
    raw: r,
  };
}

export function getNextUpcomingReservation(reservations) {
  const now = new Date();
  return (
    reservations
      .filter((r) => r.status !== 'anulat' && r.startDateTime >= now)
      .sort((a, b) => a.startDateTime - b.startDateTime)[0] ?? null
  );
}
