export const FALLBACK_IMAGE =
  'https://thumbs.dreamstime.com/z/soccer-ball-moves-neon-colored-water-splashes-dynamic-sports-action-illustration-vibrant-pink-blue-liquid-417069636.jpg?ct=jpeg';

export const DAY_NAMES_SHORT = ['Lun', 'Mar', 'Mie', 'Joi', 'Vin', 'Sâm', 'Dum'];
export const DAY_NAMES_FULL = ['Duminică', 'Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri', 'Sâmbătă'];
export const MONTHS_SHORT = ['Ian', 'Feb', 'Mar', 'Apr', 'Mai', 'Iun', 'Iul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const MONTHS_FULL = [
  'Ianuarie', 'Februarie', 'Martie', 'Aprilie', 'Mai', 'Iunie',
  'Iulie', 'August', 'Septembrie', 'Octombrie', 'Noiembrie', 'Decembrie',
];

export const toISODate = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export const parseISODate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const formatRomanianDate = (iso) => {
  if (!iso) return '';
  const d = parseISODate(iso);
  return `${DAY_NAMES_FULL[d.getDay()]}, ${d.getDate()} ${MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()}`;
};

const pad2 = (n) => String(n).padStart(2, '0');

const timeToMinutes = (hhmm) => {
  const [h, m] = hhmm.slice(0, 5).split(':').map(Number);
  return h * 60 + m;
};

const minutesToTime = (mins) => `${pad2(Math.floor(mins / 60))}:${pad2(mins % 60)}`;

export function normalizeFacility(raw) {
  const categoryName =
    typeof raw.category === 'string'
      ? raw.category
      : raw.category?.CategoryName ?? raw.CategoryName ?? 'Bază Sportivă';

  return {
    id: raw.FacilityID ?? raw.id,
    name: raw.Name ?? raw.name ?? 'Facilitate sportivă',
    category: categoryName,
    description:
      raw.Description ??
      raw.description ??
      'Facilitate sportivă modernă disponibilă pentru activități individuale sau de echipă în cadrul campusului universitar.',
    imageUrl: raw.ImageUrl ?? raw.image_url ?? FALLBACK_IMAGE,
    location: raw.Location ?? raw.location ?? 'Complex Sportiv Universitar',
    capacity: raw.Capacity ?? raw.capacity ?? 14,
    pricePerSession: Number(raw.PricePerSession ?? raw.price_per_session ?? 45),
    highlightTag:
      raw.HighlightTag ??
      raw.highlight_tag ??
      (raw.RequiresApproval ? 'Necesită aprobare' : 'Confirmare rapidă'),
    requiresApproval: Boolean(raw.RequiresApproval ?? raw.requires_approval ?? false),
    minNoticeHours: Number(raw.MinNoticeHours ?? raw.min_notice_hours ?? 0),
    openTime: (raw.OpenTime ?? raw.open_time ?? '08:00').slice(0, 5),
    closeTime: (raw.CloseTime ?? raw.close_time ?? '22:00').slice(0, 5),
    slotDurationMinutes: Number(raw.SlotDurationMinutes ?? raw.slot_duration_minutes ?? 90),
    breakMinutes: Number(raw.BreakMinutes ?? raw.break_minutes ?? 30),
  };
}

// SWAP POINT: Replace with GET /facilities/{id}/availability?date=YYYY-MM-DD
// once backend is updated.
export function generateFacilitySlots(facility, dateISO) {
  const startMin = timeToMinutes(facility.openTime);
  const endMin = timeToMinutes(facility.closeTime);
  const duration = facility.slotDurationMinutes || 90;
  const step = duration + (facility.breakMinutes || 0);

  const now = new Date();
  const isToday = dateISO === toISODate(now);
  const minAllowedMinutes = now.getHours() * 60 + now.getMinutes() + facility.minNoticeHours * 60;

  const slots = [];
  for (let cur = startMin; cur + duration <= endMin; cur += step) {
    const startStr = minutesToTime(cur);
    const endStr = minutesToTime(cur + duration);
    const isTooSoon = isToday && cur < minAllowedMinutes;

    slots.push({
      time: `${startStr} - ${endStr}`,
      available: !isTooSoon,
      reason: isTooSoon ? 'Indisponibil' : 'Liber',
    });
  }
  return slots;
}
