import { Calendar as CalendarIcon, Clock, Flame, Sparkles } from 'lucide-react';

export default function BookingHeroSection() {
  return (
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
          Rezervă terenul preferat în câteva secunde. Acces direct pentru studenții și
          cadrele didactice ale universității, fără proceduri complicate la secretariat.
        </p>

        <div className="pt-3 flex flex-wrap gap-2.5">
          <span className="bg-white/10 border border-white/15 rounded-full px-3.5 py-1.5 inline-flex items-center gap-2 text-xs text-emerald-50">
            <CalendarIcon className="w-3.5 h-3.5 text-emerald-300" />
            Programare flexibilă în avans
          </span>
          <span className="bg-white/10 border border-white/15 rounded-full px-3.5 py-1.5 inline-flex items-center gap-2 text-xs text-emerald-50">
            <Clock className="w-3.5 h-3.5 text-emerald-300" />
            Orar adaptat fiecărei baze
          </span>
          <span className="bg-white/10 border border-white/15 rounded-full px-3.5 py-1.5 inline-flex items-center gap-2 text-xs text-emerald-50">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            20% reducere automată pentru studenți
          </span>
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
            <span className="text-xs font-semibold text-emerald-300 uppercase tracking-wider">
              Campionat Universitar
            </span>
            <p className="text-white text-sm font-medium mt-0.5">
              Terenurile exterioare sunt iluminate până la ora 22:00.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
