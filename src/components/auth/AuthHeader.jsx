import { Link } from 'react-router-dom';
import { Activity, HelpCircle } from 'lucide-react';

export default function AuthHeader() {
  return (
    <header className="w-full max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-[#164E43] flex items-center justify-center text-white shadow-sm">
          <Activity className="w-5 h-5 stroke-[2.2]" />
        </div>
        <div>
          <span className="block text-lg font-bold tracking-tight text-[#164E43] leading-none">
            campus sport
          </span>
          <span className="block text-[10px] tracking-wider text-slate-400 font-medium uppercase mt-0.5">
            Mișcarea ne aduce împreună
          </span>
        </div>
      </Link>

      <nav className="hidden sm:flex items-center gap-8 text-sm font-medium text-slate-600">
        <Link to="/booking" className="hover:text-[#164E43] transition-colors">
          Facilități
        </Link>
        <Link to="/booking" className="hover:text-[#164E43] transition-colors">
          Rezervă un teren
        </Link>
        <a href="#ajutor" className="flex items-center gap-1.5 hover:text-[#164E43] transition-colors">
          <HelpCircle className="w-4 h-4 text-slate-400" />
          Ajutor & contact
        </a>
      </nav>
    </header>
  );
}
