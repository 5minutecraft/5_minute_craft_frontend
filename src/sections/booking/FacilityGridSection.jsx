import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import FacilityCard from '../../components/booking/FacilityCard';
import FacilityDetailModal from '../../components/booking/FacilityDetailModal';

export default function FacilityGridSection({
  facilities,
  loading,
  selectedId,
  isVerifiedStudent,
  onSelectFacility,
}) {
  const [previewFacility, setPreviewFacility] = useState(null);

  const handleConfirmFromModal = (facility) => {
    setPreviewFacility(null);
    onSelectFacility(facility);
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold tracking-wider text-emerald-800 uppercase">Pasul 1</span>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">Alege baza sportivă</h2>
          <p className="text-xs text-slate-500 mt-1">
            Apasă pe un card pentru detalii complete sau selectează direct terenul dorit.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 text-xs text-slate-600 bg-white border border-slate-200 px-3 py-1.5 rounded-lg">
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#164E43]" />
          Facilități disponibile ({facilities.length})
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-80 rounded-2xl bg-white border border-slate-200 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {facilities.map((facility) => (
            <FacilityCard
              key={facility.id}
              facility={facility}
              isSelected={selectedId === facility.id}
              isVerifiedStudent={isVerifiedStudent}
              onPreview={setPreviewFacility}
              onSelect={onSelectFacility}
            />
          ))}
        </div>
      )}

      <FacilityDetailModal
        facility={previewFacility}
        isVerifiedStudent={isVerifiedStudent}
        onClose={() => setPreviewFacility(null)}
        onConfirm={handleConfirmFromModal}
      />
    </section>
  );
}
