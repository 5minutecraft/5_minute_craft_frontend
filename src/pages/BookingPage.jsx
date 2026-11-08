import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  MapPin, 
  Users, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft,
  Info,
  SlidersHorizontal,
  Flame,
  ArrowRight
} from 'lucide-react';

const FACILITIES = [
  {
    id: 'f1',
    name: 'Teren sintetic exterior',
    category: 'Fotbal & Tenis',
    location: 'Baza Sportivă Nord • Corp B',
    capacity: '10 - 14 jucători',
    pricePerHour: 45,
    tag: 'Nocturnă inclusă',
    image: 'https://images.unsplash.com/photo-1529900245584-88280704c37a?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'f2',
    name: 'Sală Polivalentă Campus',
    category: 'Baschet & Volei',
    location: 'Complex Sportiv Principal',
    capacity: '10 - 20 jucători',
    pricePerHour: 60,
    tag: 'Parchet profesional',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'f3',
    name: 'Bazin Didactic & Olimpic',
    category: 'Natație & Înot liber',
    location: 'Centrul Nautic Universitar',
    capacity: 'Culoar individual / Echipă',
    pricePerHour: 35,
    tag: 'Apă încălzită 28°C',
    image: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?q=80&w=800&auto=format&fit=crop'
  }
];

const TIME_SLOTS = [
  { time: '08:00 - 09:30', available: true },
  { time: '10:00 - 11:30', available: false },
  { time: '12:00 - 13:30', available: true },
  { time: '14:00 - 15:30', available: true },
  { time: '16:00 - 17:30', available: true },
  { time: '18:00 - 19:30', available: false },
  { time: '20:00 - 21:30', available: true },
];

export default function BookingPage() {
  const [selectedFacility, setSelectedFacility] = useState(FACILITIES[0]);
  const [selectedDate, setSelectedDate] = useState('2026-11-12');
  const [selectedSlot, setSelectedSlot] = useState('14:00 - 15:30');
  const [teamName, setTeamName] = useState('');
  const [participantsCount, setParticipantsCount] = useState(10);
  const [isBooked, setIsBooked] = useState(false);

  const handleBookingConfirm = (e) => {
    e.preventDefault();
    setIsBooked(true);
    setTimeout(() => setIsBooked(false), 4500);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F8FAF9] text-slate-800 font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto w-full px-6 py-6 space-y-16">
        
        {/* ================= SECTION 1: HERO & QUICK FILTER ================= */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#164E43] rounded-3xl p-8 lg:p-12 text-white overflow-hidden relative shadow-xl">
          <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

          <div className="lg:col-span-7 space-y-5 z-10">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-800/80 text-emerald-300 text-xs font-semibold tracking-wide uppercase">
              <Flame className="w-3.5 h-3.5 text-amber-400" /> Rezervări deschise pentru semestru
            </span>
            <h1 className="text-4xl sm:text-5xl font-serif font-normal leading-tight tracking-tight">
              Mai mult sport.<br />
              Mai aproape de tine.
            </h1>
            <p className="text-emerald-100/80 text-sm sm:text-base max-w-xl font-light leading-relaxed">
              Rezervă terenul preferat în câteva secunde. Acces direct pentru studenții și cadrele didactice ale universității, fără proceduri complicate la secretariat.
            </p>

            {/* Quick Filter Bar */}
            <div className="pt-4 flex flex-wrap gap-3">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-4 py-2.5 flex items-center gap-3 text-xs">
                <CalendarIcon className="w-4 h-4 text-emerald-300" />
                <span className="text-white font-medium">Data: Azi / Mâine</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-4 py-2.5 flex items-center gap-3 text-xs">
                <Clock className="w-4 h-4 text-emerald-300" />
                <span className="text-white font-medium">Interval: 90 min</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-4 py-2.5 flex items-center gap-3 text-xs">
                <Users className="w-4 h-4 text-emerald-300" />
                <span className="text-white font-medium">Gratuit cu carnet de student</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20 rotate-1 hover:rotate-0 transition-transform duration-300">
              <img 
                src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=900&auto=format&fit=crop" 
                alt="Campus sport match" 
                className="w-full h-72 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-5">
                <span className="text-xs font-semibold text-emerald-300 uppercase tracking-wider">Campionat Universitar</span>
                <p className="text-white text-sm font-medium mt-0.5">Terenurile exterioare sunt iluminate până la ora 22:00.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 2: FACILITY SELECTOR ================= */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold tracking-wider text-emerald-800 uppercase">Pasul 1</span>
              <h2 className="text-2xl font-bold text-slate-900 mt-1">Alege baza sportivă</h2>
              <p className="text-xs text-slate-500 mt-1">Selectează terenul sau sala unde vrei să desfășori activitatea.</p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs text-slate-600 bg-white border border-slate-200 px-3 py-1.5 rounded-lg">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#164E43]" />
              Toate facilitățile disponibile ({FACILITIES.length})
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FACILITIES.map((facility) => {
              const isSelected = selectedFacility.id === facility.id;
              return (
                <div
                  key={facility.id}
                  onClick={() => setSelectedFacility(facility)}
                  className={`group cursor-pointer rounded-2xl overflow-hidden border-2 bg-white transition-all duration-200 hover:shadow-lg ${
                    isSelected ? 'border-[#164E43] ring-2 ring-[#164E43]/20 shadow-md' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="relative h-44 overflow-hidden">
                    <img 
                      src={facility.image} 
                      alt={facility.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur text-[11px] font-semibold text-[#164E43] shadow-sm">
                      {facility.tag}
                    </span>
                    {isSelected && (
                      <span className="absolute top-3 right-3 bg-[#164E43] text-white p-1 rounded-full shadow-md">
                        <CheckCircle2 className="w-4 h-4" />
                      </span>
                    )}
                  </div>

                  <div className="p-5 space-y-3">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">{facility.category}</span>
                      <h3 className="text-base font-bold text-slate-900 mt-0.5">{facility.name}</h3>
                    </div>

                    <div className="space-y-1.5 text-xs text-slate-500">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{facility.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-3.5 h-3.5 text-slate-400" />
                        <span>{facility.capacity}</span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-900">
                        {facility.pricePerHour} RON <span className="text-[10px] text-slate-400 font-normal">/ sesiune (90m)</span>
                      </span>
                      <button 
                        className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
                          isSelected ? 'bg-[#164E43] text-white' : 'bg-slate-100 text-slate-700 group-hover:bg-[#164E43] group-hover:text-white'
                        }`}
                      >
                        {isSelected ? 'Selectat' : 'Alege'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================= SECTION 3: CALENDAR & TIMETABLE ================= */}
        <section className="space-y-6">
          <div>
            <span className="text-xs font-semibold tracking-wider text-emerald-800 uppercase">Pasul 2 & 3</span>
            <h2 className="text-2xl font-bold text-slate-900 mt-1">Alege ora. Adună echipa.</h2>
            <p className="text-xs text-slate-500 mt-1">Selectează ziua și intervalul orar dorit pentru {selectedFacility.name}.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Interactive Schedule & Slot Picker */}
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
              
              {/* Date selection row */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-3">
                  Data rezervării
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { label: 'Azi', date: '2026-11-07', day: 'Sâmbătă' },
                    { label: 'Mâine', date: '2026-11-08', day: 'Duminică' },
                    { label: 'Luni', date: '2026-11-09', day: '9 Nov' },
                    { label: 'Marți', date: '2026-11-10', day: '10 Nov' }
                  ].map((d) => (
                    <button
                      key={d.date}
                      type="button"
                      onClick={() => setSelectedDate(d.date)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        selectedDate === d.date 
                          ? 'border-[#164E43] bg-emerald-50/50 ring-1 ring-[#164E43]' 
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span className="block text-xs font-semibold text-slate-900">{d.label}</span>
                      <span className="block text-[11px] text-slate-500 mt-0.5">{d.day}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Slots */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-3">
                  Intervale orare disponibile
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {TIME_SLOTS.map((slot) => {
                    const isSelected = selectedSlot === slot.time;
                    return (
                      <button
                        key={slot.time}
                        disabled={!slot.available}
                        type="button"
                        onClick={() => setSelectedSlot(slot.time)}
                        className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1 ${
                          !slot.available 
                            ? 'bg-slate-50 border-slate-200 text-slate-300 cursor-not-allowed line-through' 
                            : isSelected
                              ? 'border-[#164E43] bg-[#164E43] text-white shadow-sm'
                              : 'border-slate-200 hover:border-[#164E43] text-slate-800'
                        }`}
                      >
                        <Clock className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-slate-400'}`} />
                        <span className="text-xs font-bold">{slot.time}</span>
                        <span className={`text-[10px] ${isSelected ? 'text-emerald-100' : 'text-slate-400'}`}>
                          {slot.available ? 'Liber' : 'Ocupat'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Facility Rule Notice */}
              <div className="bg-[#EDF3F0] rounded-xl p-4 flex items-start gap-3 border border-emerald-100">
                <Info className="w-4 h-4 text-[#164E43] shrink-0 mt-0.5" />
                <div className="text-xs text-slate-600 leading-relaxed">
                  <span className="font-semibold text-slate-900 block">Regulă de utilizare a terenurilor</span>
                  Accesul este permis doar cu încălțăminte sport dedicată de interior/exterior și cu legitimația de student/cadru didactic validă pentru scanare la recepție.
                </div>
              </div>

            </div>

            {/* Right: Booking Summary & Final Action */}
            <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
              <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                Sumar Rezervare
              </h3>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-50">
                  <span className="text-slate-500">Teren selectat:</span>
                  <span className="font-semibold text-slate-800">{selectedFacility.name}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-50">
                  <span className="text-slate-500">Locație:</span>
                  <span className="font-semibold text-slate-800 text-right">{selectedFacility.location}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-50">
                  <span className="text-slate-500">Data & Ora:</span>
                  <span className="font-semibold text-[#164E43]">{selectedDate} • {selectedSlot}</span>
                </div>
              </div>

              {/* Form Inputs for Team details */}
              <form onSubmit={handleBookingConfirm} className="space-y-4 pt-2">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Nume echipă / Grup (opțional)
                  </label>
                  <input
                    type="text"
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    placeholder="ex. Echipa FIESC Anul 3"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#164E43]/20 focus:border-[#164E43]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Număr estimat participanți
                  </label>
                  <input
                    type="number"
                    min="2"
                    max="30"
                    value={participantsCount}
                    onChange={(e) => setParticipantsCount(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#164E43]/20 focus:border-[#164E43]"
                  />
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500">Cost total rezervare:</span>
                  <span className="text-lg font-bold text-[#164E43]">
                    {selectedFacility.pricePerHour} RON
                  </span>
                </div>

                {isBooked && (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Rezervarea a fost transmisă cu succes! Vei primi confirmarea pe e-mail.</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#164E43] hover:bg-[#123e35] text-white py-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
                >
                  <span>Confirmă Rezervarea</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}