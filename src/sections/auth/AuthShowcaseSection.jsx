import { MapPin } from 'lucide-react';

export default function AuthShowcaseSection() {
  return (
    <div className="lg:col-span-6 relative h-[620px] rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between p-8 text-white bg-[#0e2c26]">
      <img
        src="https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1200&auto=format&fit=crop"
        alt="Campus Basketball"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#0a231e] via-[#0e2c26]/60 to-transparent z-0" />

      <div className="relative z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-xs font-medium text-slate-800 shadow-sm self-start">
        <MapPin className="w-3.5 h-3.5 text-[#164E43]" />
        Ne vedem în campus.
      </div>

      <div className="relative z-10 space-y-4">
        <span className="text-[11px] tracking-widest uppercase font-semibold text-emerald-300">
          Campusul tău, ritmul tău.
        </span>
        <h2 className="text-4xl sm:text-5xl font-serif font-normal leading-tight tracking-tight">
          Mai mult sport.<br />
          Mai aproape<br />
          de tine.
        </h2>
        <p className="text-slate-200 text-sm max-w-sm font-light leading-relaxed">
          Timp pentru tine. Spațiu pentru echipa ta. Fă loc mișcării în viața de campus.
        </p>

        <div className="pt-4 border-t border-white/20 flex items-center gap-3 text-xs text-slate-300">
          <span>Tenis</span>
          <span>•</span>
          <span>Baschet & volei</span>
          <span>•</span>
          <span>Înot</span>
        </div>
      </div>
    </div>
  );
}
