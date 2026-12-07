import { useState } from 'react';
import { ArrowRight, Eye, EyeOff, GraduationCap, Loader2, Mail } from 'lucide-react';

export default function RegisterForm({ formData, onChange, loading, onSubmit }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Nume
          </label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={onChange}
            placeholder="Numele tău"
            className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#164E43]/20 focus:border-[#164E43] transition-all"
            required
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Prenume
          </label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={onChange}
            placeholder="Prenumele tău"
            className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#164E43]/20 focus:border-[#164E43] transition-all"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-700 mb-1">
          E-mail universitar
        </label>
        <div className="relative">
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={onChange}
            placeholder="nume@stud.univ.ro"
            className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg pr-9 focus:outline-none focus:ring-2 focus:ring-[#164E43]/20 focus:border-[#164E43] transition-all"
            required
          />
          <Mail className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
        <p className="text-[11px] text-slate-400 mt-1">
          Vei primi un link de confirmare la această adresă.
        </p>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-700 mb-1">
          Parolă
        </label>
        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            minLength={8}
            value={formData.password}
            onChange={onChange}
            placeholder="Creează o parolă"
            className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg pr-9 focus:outline-none focus:ring-2 focus:ring-[#164E43]/20 focus:border-[#164E43] transition-all"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Ascunde parola' : 'Arată parola'}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none cursor-pointer"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
        <p className="text-[11px] text-slate-400 mt-1">
          Minimum 8 caractere, o literă mare și o cifră.
        </p>
      </div>

      {/* Student Verification Box */}
      <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-3.5 space-y-3">
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            name="isStudent"
            checked={formData.isStudent}
            onChange={onChange}
            className="mt-0.5 rounded border-slate-300 text-[#164E43] focus:ring-[#164E43]"
          />
          <div className="text-xs">
            <span className="font-semibold text-slate-800 inline-flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-[#164E43]" />
              Sunt student înmatriculat (-20% la rezervări)
            </span>
            <span className="block text-[11px] text-slate-500 mt-0.5">
              Reducerea se aplică automat după verificarea legitimației.
            </span>
          </div>
        </label>

        {formData.isStudent && (
          <div>
            <label className="block text-[11px] font-medium text-slate-700 mb-1">
              Număr carnet / legitimație de student
            </label>
            <input
              type="text"
              name="studentCardNumber"
              value={formData.studentCardNumber}
              onChange={onChange}
              placeholder="ex. 12345 / FIESC"
              required={formData.isStudent}
              className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#164E43]/20 focus:border-[#164E43]"
            />
          </div>
        )}
      </div>

      <div className="text-[11px] text-slate-500 leading-snug pt-0.5">
        <label className="flex items-start gap-2 cursor-pointer">
          <input
            type="checkbox"
            name="termsAccepted"
            checked={formData.termsAccepted}
            onChange={onChange}
            required
            className="mt-0.5 rounded border-slate-300 text-[#164E43] focus:ring-[#164E43]"
          />
          <span>
            Sunt de acord cu{' '}
            <a href="#termeni" className="underline hover:text-slate-800">Termenii și condițiile</a>
            {' '}și{' '}
            <a href="#regulament" className="underline hover:text-slate-800">Regulamentul facilităților</a>.
            Am citit{' '}
            <a href="#confidentialitate" className="underline hover:text-slate-800">Politica de confidențialitate</a>.
          </span>
        </label>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#164E43] hover:bg-[#123e35] disabled:opacity-60 text-white py-2.5 px-4 rounded-xl text-xs font-medium flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg cursor-pointer"
      >
        <span>{loading ? 'Se procesează...' : 'Creează contul'}</span>
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
      </button>
    </form>
  );
}
