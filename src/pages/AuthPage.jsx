import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import {
  Activity,
  HelpCircle,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Loader2,
} from 'lucide-react';

export default function AuthPage() {
  const navigate = useNavigate();
  const { login, register, isAuthenticated } = useAuth();
  const [authMode, setAuthMode] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated()) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  // Form states
  const [formData, setFormData] = useState({
    lastName: '',
    firstName: '',
    email: '',
    password: '',
    rememberMe: false,
    termsAccepted: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setNotice('');

    try {
      if (authMode === 'register') {
        await register(formData);
      }
      await login(formData.email, formData.password);
      navigate('/dashboard');
    } catch (err) {
      // 403 right after register = the backend sends a confirmation email first.
      if (authMode === 'register' && err.status === 403) {
        setNotice('Cont creat! Verifică emailul pentru linkul de activare, apoi intră în cont.');
        setAuthMode('login');
      } else {
        setError(err.message || 'A apărut o eroare. Încearcă din nou.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F8FAF9] text-slate-800 font-sans selection:bg-[#164E43] selection:text-white">
      {/* 1. Header */}
      <header className="w-full max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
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
        </div>

        <nav className="flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#facilitati" className="hover:text-[#164E43] transition-colors">
            Facilități
          </a>
          <a href="#rezerva" className="hover:text-[#164E43] transition-colors">
            Rezervă un teren
          </a>
          <a href="#ajutor" className="flex items-center gap-1.5 hover:text-[#164E43] transition-colors">
            <HelpCircle className="w-4 h-4 text-slate-400" />
            Ajutor & contact
          </a>
        </nav>
      </header>

      {/* 2. Main Content Grid */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

        {/* Left Column: Visual Showcase Card */}
        <div className="lg:col-span-6 relative h-[620px] rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between p-8 text-white bg-[#0e2c26]">
          {/* Background Image */}
          <img
            src="https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1200&auto=format&fit=crop"
            alt="Campus Basketball"
            className="absolute inset-0 w-full h-full object-cover z-0"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a231e] via-[#0e2c26]/60 to-transparent z-0" />

          {/* Badge Top Left */}
          <div className="relative z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-xs font-medium text-slate-800 shadow-sm self-start">
            <MapPin className="w-3.5 h-3.5 text-[#164E43]" />
            Ne vedem în campus.
          </div>

          {/* Hero Content Bottom */}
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

        {/* Right Column: Authentication Box */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-md">

            {/* Header Titles */}
            <div className="mb-6">
              <span className="text-xs uppercase tracking-wider font-semibold text-slate-400">
                {authMode === 'login' ? 'Spațiul tău personal' : 'Intră în comunitate'}
              </span>
              <h2 className="text-3xl font-semibold text-slate-900 mt-1">
                {authMode === 'login' ? 'Bine ai revenit!' : 'Mișcarea începe cu tine.'}
              </h2>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                {authMode === 'login'
                  ? 'Intră în cont și continuă de unde ai rămas. Terenul, echipa și rezervările tale te așteaptă.'
                  : 'Creează-ți contul cu adresa de e-mail universitară și fă primul pas spre următoarea rezervare.'}
              </p>
            </div>

            {/* Tab Pills */}
            <div className="bg-slate-100 p-1 rounded-xl flex items-center mb-6">
              <button
                type="button"
                onClick={() => setAuthMode('login')}
                className={`flex-1 py-2 text-xs font-medium rounded-lg transition-all ${
                  authMode === 'login'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                Logare
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('register')}
                className={`flex-1 py-2 text-xs font-medium rounded-lg transition-all ${
                  authMode === 'register'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                Înregistrare
              </button>
            </div>

            {error && (
              <div role="alert" className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-xs">
                {error}
              </div>
            )}
            {notice && (
              <div role="status" className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 text-xs">
                {notice}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Extra fields for Registration */}
              {authMode === 'register' && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Nume
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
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
                      onChange={handleChange}
                      placeholder="Prenumele tău"
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#164E43]/20 focus:border-[#164E43] transition-all"
                      required
                    />
                  </div>
                </div>
              )}

              {/* Email Field */}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {authMode === 'login' ? 'Adresă de e-mail' : 'E-mail universitar'}
                </label>
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="nume@stud.univ.ro"
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg pr-9 focus:outline-none focus:ring-2 focus:ring-[#164E43]/20 focus:border-[#164E43] transition-all"
                    required
                  />
                  <Mail className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
                {authMode === 'register' && (
                  <p className="text-[11px] text-slate-400 mt-1">
                    Vei primi un link de confirmare la această adresă.
                  </p>
                )}
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Parolă
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder={authMode === 'login' ? 'Introdu parola' : 'Creează o parolă'}
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg pr-9 focus:outline-none focus:ring-2 focus:ring-[#164E43]/20 focus:border-[#164E43] transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {authMode === 'register' && (
                  <p className="text-[11px] text-slate-400 mt-1">
                    Minimum 8 caractere, o literă mare și o cifră.
                  </p>
                )}
              </div>

              {/* Checkboxes & Links */}
              {authMode === 'login' ? (
                <div className="flex items-center justify-between text-xs pt-1">
                  <label className="flex items-center gap-2 cursor-pointer text-slate-600">
                    <input
                      type="checkbox"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleChange}
                      className="rounded border-slate-300 text-[#164E43] focus:ring-[#164E43]"
                    />
                    <span>Ține-mă minte</span>
                  </label>
                  <a href="#forgot" className="font-medium text-slate-600 hover:text-[#164E43] transition-colors">
                    Ai uitat parola?
                  </a>
                </div>
              ) : (
                <div className="text-[11px] text-slate-500 leading-snug pt-1">
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="termsAccepted"
                      checked={formData.termsAccepted}
                      onChange={handleChange}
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
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#164E43] hover:bg-[#123e35] disabled:opacity-60 text-white py-2.5 px-4 rounded-xl text-xs font-medium flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg cursor-pointer"
              >
                <span>{loading ? 'Se procesează...' : authMode === 'login' ? 'Intră în cont' : 'Creează contul'}</span>
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </form>

            {/* Bottom Form Switch Prompt */}
            <div className="text-center text-xs text-slate-500 mt-4">
              {authMode === 'login' ? (
                <>
                  Nu ai încă un cont?{' '}
                  <button
                    onClick={() => setAuthMode('register')}
                    className="font-semibold text-slate-800 hover:underline cursor-pointer"
                  >
                    Înregistrează-te
                  </button>
                </>
              ) : (
                <>
                  Ai deja un cont?{' '}
                  <button
                    onClick={() => setAuthMode('login')}
                    className="font-semibold text-slate-800 hover:underline cursor-pointer"
                  >
                    Intră în cont
                  </button>
                </>
              )}
            </div>

            {/* Information Card Badge */}
            <div className="mt-6 bg-[#EDF3F0] rounded-xl p-3.5 flex items-start gap-3 border border-emerald-100/50">
              <ShieldCheck className="w-4 h-4 text-[#164E43] shrink-0 mt-0.5" />
              <div className="text-[11px] leading-relaxed">
                <span className="font-semibold text-slate-800 block">
                  {authMode === 'login' ? 'Un cont pentru viața de campus' : 'Pentru studenți, cadre didactice și personal universitar.'}
                </span>
                <p className="text-slate-500 mt-0.5">
                  {authMode === 'login'
                    ? 'Rezervă facilități, urmărește cererile și gestionează-ți programul sportiv, într-un singur loc.'
                    : 'Acest formular creează doar conturi de utilizator.'}
                </p>
              </div>
            </div>

          </div>
        </div>

      </main>

      {/* 3. Footer */}
      <footer className="w-full bg-[#164E43] text-emerald-100 text-xs py-4 px-6 mt-6">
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
    </div>
  );
}
