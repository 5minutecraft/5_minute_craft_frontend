import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthHeader from '../components/auth/AuthHeader';
import AuthFooter from '../components/auth/AuthFooter';
import AuthShowcaseSection from '../sections/auth/AuthShowcaseSection';
import AuthFormSection from '../sections/auth/AuthFormSection';

export default function AuthPage() {
  const navigate = useNavigate();
  const { login, register, isAuthenticated } = useAuth();

  const [authMode, setAuthMode] = useState('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const [formData, setFormData] = useState({
    lastName: '',
    firstName: '',
    email: '',
    password: '',
    isStudent: false,
    studentCardNumber: '',
    rememberMe: false,
    termsAccepted: false,
  });

  useEffect(() => {
    if (isAuthenticated()) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSwitchMode = (mode) => {
    setAuthMode(mode);
    setError('');
    setNotice('');
  };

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
        await register({
          ...formData,
          is_student: formData.isStudent,
          student_card_number: formData.isStudent ? formData.studentCardNumber : null,
        });
      }
      await login(formData.email, formData.password);
      navigate('/dashboard');
    } catch (err) {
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
      <AuthHeader />

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <AuthShowcaseSection />

        <AuthFormSection
          authMode={authMode}
          onSwitchMode={handleSwitchMode}
          formData={formData}
          onChange={handleChange}
          loading={loading}
          error={error}
          notice={notice}
          onSubmit={handleSubmit}
        />
      </main>

      <AuthFooter />
    </div>
  );
}
