import React from 'react';
import { Activity, HelpCircle, Calendar, LayoutDashboard } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const location = useLocation();
  const { user, logout } = useAuth();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="w-full max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
      <Link to="/booking" className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-[#164E43] flex items-center justify-center text-white shadow-sm">
          <Activity className="w-5 h-5 stroke-[2.2]" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-[#164E43] leading-none">
            campus sport
          </h1>
          <p className="text-[10px] tracking-wider text-slate-400 font-medium uppercase mt-0.5">
            Mișcarea ne aduce împreună
          </p>
        </div>
      </Link>

      <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
        <Link 
          to="/booking" 
          className={`flex items-center gap-1.5 transition-colors ${isActive('/booking') ? 'text-[#164E43] font-semibold' : 'hover:text-[#164E43]'}`}
        >
          <Calendar className="w-4 h-4" />
          Rezervă un teren
        </Link>
        
        <Link 
          to="/dashboard" 
          className={`flex items-center gap-1.5 transition-colors ${isActive('/dashboard') ? 'text-[#164E43] font-semibold' : 'hover:text-[#164E43]'}`}
        >
          <LayoutDashboard className="w-4 h-4" />
          Panou de control
        </Link>

        <span className="text-xs text-slate-500">{user?.FirstName} {user?.LastName}</span>
        <button
          type="button"
          onClick={logout}
          className="text-xs px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          Ieși din cont
        </button>
      </nav>
    </header>
  );
}