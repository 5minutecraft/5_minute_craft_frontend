import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full bg-[#164E43] text-emerald-100 text-xs py-5 px-6 mt-16">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="font-bold tracking-tight text-white">campus sport</span>
          <span className="text-emerald-300/60 hidden sm:inline">•</span>
          <span className="text-emerald-300/80 text-[11px]">
            © 2026 Campus Sport • Sportul face parte din viața de campus.
          </span>
        </div>

        <div className="flex items-center gap-6 text-[11px] text-emerald-200">
          <a href="#regulament" className="hover:text-white transition-colors">Regulament</a>
          <a href="#confidentialitate" className="hover:text-white transition-colors">Confidențialitate</a>
          <a href="#ajutor" className="hover:text-white transition-colors">Ajutor & contact</a>
        </div>
      </div>
    </footer>
  );
}