import { ShieldCheck } from 'lucide-react';
import LoginForm from '../../components/auth/LoginForm';
import RegisterForm from '../../components/auth/RegisterForm';

export default function AuthFormSection({
  authMode,
  onSwitchMode,
  formData,
  onChange,
  loading,
  error,
  notice,
  onSubmit,
}) {
  const isLogin = authMode === 'login';

  return (
    <div className="lg:col-span-6 flex justify-center">
      <div className="w-full max-w-md">
        <div className="mb-6">
          <span className="text-xs uppercase tracking-wider font-semibold text-slate-400">
            {isLogin ? 'Spațiul tău personal' : 'Intră în comunitate'}
          </span>
          <h2 className="text-3xl font-semibold text-slate-900 mt-1">
            {isLogin ? 'Bine ai revenit!' : 'Mișcarea începe cu tine.'}
          </h2>
          <p className="text-xs text-slate-500 mt-2 leading-relaxed">
            {isLogin
              ? 'Intră în cont și continuă de unde ai rămas. Terenul, echipa și rezervările tale te așteaptă.'
              : 'Creează-ți contul cu adresa de e-mail universitară și fă primul pas spre următoarea rezervare.'}
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="bg-slate-100 p-1 rounded-xl flex items-center mb-6">
          <button
            type="button"
            onClick={() => onSwitchMode('login')}
            className={`flex-1 py-2 text-xs font-medium rounded-lg transition-all cursor-pointer ${
              isLogin
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Logare
          </button>
          <button
            type="button"
            onClick={() => onSwitchMode('register')}
            className={`flex-1 py-2 text-xs font-medium rounded-lg transition-all cursor-pointer ${
              !isLogin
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

        {isLogin ? (
          <LoginForm
            formData={formData}
            onChange={onChange}
            loading={loading}
            onSubmit={onSubmit}
          />
        ) : (
          <RegisterForm
            formData={formData}
            onChange={onChange}
            loading={loading}
            onSubmit={onSubmit}
          />
        )}

        <div className="text-center text-xs text-slate-500 mt-4">
          {isLogin ? (
            <>
              Nu ai încă un cont?{' '}
              <button
                type="button"
                onClick={() => onSwitchMode('register')}
                className="font-semibold text-slate-800 hover:underline cursor-pointer"
              >
                Înregistrează-te
              </button>
            </>
          ) : (
            <>
              Ai deja un cont?{' '}
              <button
                type="button"
                onClick={() => onSwitchMode('login')}
                className="font-semibold text-slate-800 hover:underline cursor-pointer"
              >
                Intră în cont
              </button>
            </>
          )}
        </div>

        <div className="mt-6 bg-[#EDF3F0] rounded-xl p-3.5 flex items-start gap-3 border border-emerald-100/50">
          <ShieldCheck className="w-4 h-4 text-[#164E43] shrink-0 mt-0.5" />
          <div className="text-[11px] leading-relaxed">
            <span className="font-semibold text-slate-800 block">
              {isLogin
                ? 'Un cont pentru viața de campus'
                : 'Pentru studenți, cadre didactice și personal universitar.'}
            </span>
            <p className="text-slate-500 mt-0.5">
              {isLogin
                ? 'Rezervă facilități, urmărește cererile și gestionează-ți programul sportiv, într-un singur loc.'
                : 'Acest formular creează doar conturi de utilizator.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
