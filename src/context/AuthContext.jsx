import { createContext, useContext, useEffect, useState } from 'react';
import { authApi } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!token);

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  // Only the token is stored; the profile is always fetched fresh,
  // so an expired token logs the user out.
  useEffect(() => {
    if (!token) return;
    authApi.getProfile(token)
      .then(setUser)
      .catch(() => {
        localStorage.removeItem('token');
        setToken(null);
      })
      .finally(() => setLoading(false));
  }, [token]);

  const login = async (email, password) => {
    const { access_token } = await authApi.login({ username: email, password });
    const profile = await authApi.getProfile(access_token);
    localStorage.setItem('token', access_token);
    setUser(profile);
    setToken(access_token);
  };

  const register = ({ firstName, lastName, email, password }) =>
    authApi.register({ first_name: firstName, last_name: lastName, email, password });

  const value = {
    user,
    token,
    loading,
    login,
    register,
    logout,
    isAuthenticated: () => !!token && !!user,
    isAdmin: user?.Role === 'Admin',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components -- hook lives next to its provider
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
