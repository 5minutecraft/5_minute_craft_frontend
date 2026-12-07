import { useState } from 'react';
import { ArrowRight, Eye, EyeOff, Loader2, Mail } from 'lucide-react';

export default function LoginForm({ formData, onChange, loading, onSubmit }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-slate-700 mb-1">
          Adresă de e-mail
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
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-700 mb-1">
          Parolă
        </label>
        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            value={formData.password}
            onChange={onChange}
            placeholder="Introdu parola"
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
      </div>

      <div className="flex items-center justify-between text-xs pt-1">
        <label className="flex items-center gap-2 cursor-pointer text-slate-600">
          <input
            type="checkbox"
            name="rememberMe"
            checked={formData.rememberMe}
            onChange={onChange}
            className="rounded border-slate-300 text-[#164E43] focus:ring-[#164E43]"
          />
          <span>Ține-mă minte</span>
        </label>
        <a href="#forgot" className="font-medium text-slate-600 hover:text-[#164E43] transition-colors">
          Ai uitat parola?
        </a>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#164E43] hover:bg-[#123e35] disabled:opacity-60 text-white py-2.5 px-4 rounded-xl text-xs font-medium flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg cursor-pointer"
      >
        <span>{loading ? 'Se procesează...' : 'Intră în cont'}</span>
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
      </button>
    </form>
  );
}
