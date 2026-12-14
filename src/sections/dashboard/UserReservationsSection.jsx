import { useState } from 'react';
import { Clock, Search } from 'lucide-react';
import UserReservationCard from '../../components/dashboard/UserReservationCard';

const TABS = [
  { id: 'toate', label: 'Toate' },
  { id: 'confirmat', label: 'Confirmate' },
  { id: 'asteptare', label: 'În așteptare' },
  { id: 'anulat', label: 'Anulate' },
];

export default function UserReservationsSection({
  reservations,
  pendingCount,
  loading,
  onEdit,
  onCancel,
}) {
  const [activeTab, setActiveTab] = useState('toate');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredReservations = reservations.filter((r) => {
    const matchesTab = activeTab === 'toate' ? true : r.status === activeTab;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      r.facility.toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q) ||
      r.code.toLowerCase().includes(q);
    return matchesTab && matchesSearch;
  });

  return (
    <section className="space-y-5">
      {/* Friendly Pending Notice */}
      {pendingCount > 0 && (
        <div className="bg-amber-50/90 border border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-amber-900">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-amber-600 shrink-0" />
            <div className="text-xs">
              <span className="font-semibold">
                Ai {pendingCount}{' '}
                {pendingCount === 1
                  ? 'rezervare în așteptarea aprobării.'
                  : 'rezervări în așteptarea aprobării.'}
              </span>
              <span className="text-amber-700 block sm:inline sm:ml-1">
                Vei primi confirmarea imediat ce administratorul validează intervalul.
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('asteptare')}
            className="text-xs font-semibold bg-amber-600 hover:bg-amber-700 text-white px-3.5 py-1.5 rounded-lg transition-colors shrink-0 cursor-pointer"
          >
            Vezi solicitările
          </button>
        </div>
      )}

      {/* Toolbar: Tabs & Search */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded-xl w-fit">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`text-xs font-semibold px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative min-w-[260px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Caută după teren, sport sau cod..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#164E43]/20 focus:border-[#164E43] bg-slate-50/50"
          />
        </div>
      </div>

      {/* Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-44 rounded-2xl bg-white border border-slate-200 animate-pulse" />
          ))}
        </div>
      ) : filteredReservations.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-xs text-slate-400">
          Nu a fost găsită nicio rezervare conform filtrelor selectate.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredReservations.map((reservation) => (
            <UserReservationCard
              key={reservation.id}
              reservation={reservation}
              onEdit={onEdit}
              onCancel={onCancel}
            />
          ))}
        </div>
      )}
    </section>
  );
}
