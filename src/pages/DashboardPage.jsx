import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { 
  CheckCircle2, 
  Clock, 
  XCircle, 
  AlertCircle, 
  Search, 
  Filter, 
  ArrowUpRight, 
  Download,
  Calendar,
  Building2,
  UserCheck,
  MoreVertical,
  Check,
  X
} from 'lucide-react';

const INITIAL_RESERVATIONS = [
  {
    id: 'REZ-2026-089',
    user: 'Mihai Popescu',
    email: 'm.popescu@stud.univ.ro',
    facility: 'Teren sintetic exterior',
    category: 'Fotbal',
    date: '08 Nov 2026',
    time: '18:00 - 19:30',
    participants: 12,
    status: 'confirmat' // confirmat | asteptare | anulat
  },
  {
    id: 'REZ-2026-090',
    user: 'Elena Dumitrescu',
    email: 'e.dumitrescu@stud.univ.ro',
    facility: 'Sală Polivalentă Campus',
    category: 'Volei',
    date: '08 Nov 2026',
    time: '20:00 - 21:30',
    participants: 10,
    status: 'asteptare'
  },
  {
    id: 'REZ-2026-091',
    user: 'Alexandru Radu',
    email: 'a.radu@stud.univ.ro',
    facility: 'Bazin Didactic & Olimpic',
    category: 'Înot',
    date: '09 Nov 2026',
    time: '14:00 - 15:30',
    participants: 4,
    status: 'confirmat'
  },
  {
    id: 'REZ-2026-092',
    user: 'Andreea Ionescu',
    email: 'a.ionescu@stud.univ.ro',
    facility: 'Teren sintetic exterior',
    category: 'Tenis',
    date: '09 Nov 2026',
    time: '16:00 - 17:30',
    participants: 2,
    status: 'anulat'
  },
  {
    id: 'REZ-2026-093',
    user: 'Cristian Stan',
    email: 'c.stan@stud.univ.ro',
    facility: 'Sală Polivalentă Campus',
    category: 'Baschet',
    date: '10 Nov 2026',
    time: '12:00 - 13:30',
    participants: 14,
    status: 'asteptare'
  }
];

export default function DashboardPage() {
  const [reservations, setReservations] = useState(INITIAL_RESERVATIONS);
  const [activeTab, setActiveTab] = useState('toate');
  const [searchQuery, setSearchQuery] = useState('');

  // Action handlers
  const handleApprove = (id) => {
    setReservations(prev => 
      prev.map(item => item.id === id ? { ...item, status: 'confirmat' } : item)
    );
  };

  const handleReject = (id) => {
    setReservations(prev => 
      prev.map(item => item.id === id ? { ...item, status: 'anulat' } : item)
    );
  };

  // Metrics calculation
  const totalCount = reservations.length;
  const confirmedCount = reservations.filter(r => r.status === 'confirmat').length;
  const pendingCount = reservations.filter(r => r.status === 'asteptare').length;
  const cancelledCount = reservations.filter(r => r.status === 'anulat').length;

  // Filtered reservations
  const filteredReservations = reservations.filter(r => {
    const matchesTab = 
      activeTab === 'toate' ? true :
      activeTab === 'confirmat' ? r.status === 'confirmat' :
      activeTab === 'asteptare' ? r.status === 'asteptare' :
      r.status === 'anulat';

    const matchesSearch = 
      r.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.facility.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.id.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesTab && matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F8FAF9] text-slate-800 font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto w-full px-6 py-6 space-y-8 flex-1">
        
        {/* ================= PAGE TITLE & BREADCRUMB ================= */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-800">
              <span>Administrare</span>
              <span>•</span>
              <span>Complex Sportiv Universitar</span>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mt-1">Panou de control</h1>
            <p className="text-xs text-slate-500 mt-1">
              Monitorizează gradul de ocupare al terenurilor și gestionează solicitările de rezervare.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button 
              type="button"
              className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition-colors shadow-sm text-slate-700"
            >
              <Download className="w-3.5 h-3.5 text-slate-500" />
              Exportă raport
            </button>
            <div className="text-xs font-semibold px-3 py-2 rounded-xl bg-emerald-50 text-[#164E43] border border-emerald-100 flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5" />
              Admin Conectat
            </div>
          </div>
        </div>

        {/* ================= STATS CARDS (04, 02, 03, 01) ================= */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total rezervări</span>
              <Calendar className="w-4 h-4 text-slate-400" />
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-slate-900 leading-none">
                {String(totalCount).padStart(2, '0')}
              </span>
              <span className="text-[11px] text-slate-500">în această săptămână</span>
            </div>
          </div>

          <div className="bg-[#164E43] text-white border border-[#164E43] rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-200">Active / Confirmate</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-300" />
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-white leading-none">
                {String(confirmedCount).padStart(2, '0')}
              </span>
              <span className="text-[11px] text-emerald-200">terenuri pregătite</span>
            </div>
          </div>

          <div className="bg-white border border-amber-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-700">În așteptare</span>
              <Clock className="w-4 h-4 text-amber-500" />
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-amber-900 leading-none">
                {String(pendingCount).padStart(2, '0')}
              </span>
              <span className="text-[11px] text-amber-700">necesită verificare</span>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Anulate</span>
              <XCircle className="w-4 h-4 text-rose-400" />
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-slate-900 leading-none">
                {String(cancelledCount).padStart(2, '0')}
              </span>
              <span className="text-[11px] text-slate-500">eliberate pentru alții</span>
            </div>
          </div>

        </div>

        {/* ================= PENDING APPROVAL NOTIFICATION BANNER ================= */}
        {pendingCount > 0 && (
          <div className="bg-amber-50/80 border border-amber-200/80 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-amber-900">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
              <div className="text-xs">
                <span className="font-semibold block sm:inline">Ai {pendingCount} solicitări noi în așteptare.</span>
                <span className="text-amber-700 sm:ml-1">Confirmă dacă studenții au legitimații active pentru a debloca intervalele de teren.</span>
              </div>
            </div>
            <button 
              onClick={() => setActiveTab('asteptare')}
              className="text-xs font-semibold bg-amber-600 hover:bg-amber-700 text-white px-3.5 py-1.5 rounded-lg transition-colors shrink-0"
            >
              Filtrează cererile
            </button>
          </div>
        )}

        {/* ================= RESERVATIONS TABLE SECTION ================= */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          
          {/* Table Toolbar */}
          <div className="p-5 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Filter Tabs */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl w-fit">
              {[
                { id: 'toate', label: 'Toate cererile' },
                { id: 'confirmat', label: 'Confirmate' },
                { id: 'asteptare', label: 'În așteptare' },
                { id: 'anulat', label: 'Anulate' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${
                    activeTab === tab.id 
                      ? 'bg-white text-slate-900 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative min-w-[280px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Caută după nume, cod sau teren..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#164E43]/20 focus:border-[#164E43] bg-slate-50/50"
              />
            </div>
          </div>

          {/* Table Contents */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/75 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-5">Cod Rezervare</th>
                  <th className="py-3 px-5">Facilitate & Sport</th>
                  <th className="py-3 px-5">Solicitant</th>
                  <th className="py-3 px-5">Data & Interval Orar</th>
                  <th className="py-3 px-5">Status</th>
                  <th className="py-3 px-5 text-right">Acțiuni</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                {filteredReservations.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center py-12 text-slate-400">
                      Nu a fost găsită nicio rezervare conform filtrelor selectate.
                    </td>
                  </tr>
                ) : (
                  filteredReservations.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-5 font-mono text-[11px] font-semibold text-slate-600">
                        {row.id}
                      </td>

                      <td className="py-3.5 px-5">
                        <span className="font-semibold text-slate-900 block">{row.facility}</span>
                        <span className="text-[11px] text-slate-400">{row.category} • {row.participants} persoane</span>
                      </td>

                      <td className="py-3.5 px-5">
                        <span className="font-medium text-slate-900 block">{row.user}</span>
                        <span className="text-[11px] text-slate-400">{row.email}</span>
                      </td>

                      <td className="py-3.5 px-5">
                        <div className="flex items-center gap-1.5 font-medium text-slate-800">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          <span>{row.date}</span>
                        </div>
                        <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3 text-slate-400" />
                          <span>{row.time}</span>
                        </div>
                      </td>

                      <td className="py-3.5 px-5">
                        {row.status === 'confirmat' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" /> Confirmat
                          </span>
                        )}
                        {row.status === 'asteptare' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-pulse" /> În așteptare
                          </span>
                        )}
                        {row.status === 'anulat' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-600" /> Anulat
                          </span>
                        )}
                      </td>

                      <td className="py-3.5 px-5 text-right">
                        {row.status === 'asteptare' ? (
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => handleApprove(row.id)}
                              title="Aprobă rezervarea"
                              className="p-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white rounded-lg transition-colors cursor-pointer border border-emerald-200"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleReject(row.id)}
                              title="Respinge rezervarea"
                              className="p-1.5 bg-rose-50 text-rose-700 hover:bg-rose-600 hover:text-white rounded-lg transition-colors cursor-pointer border border-rose-200"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <span className="text-[11px] text-slate-400 font-medium">Finalizat</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between text-xs text-slate-500">
            <span>Afișate {filteredReservations.length} din {reservations.length} rezervări</span>
            <div className="flex items-center gap-2">
              <span className="text-[11px]">Pagina 1 din 1</span>
            </div>
          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}