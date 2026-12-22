import { createContext, useContext, useState, useEffect } from 'react';
import {
  authenticateUser,
  clearSession,
  loadSession,
  registerUser,
  updateStoredUser,
} from '@/lib/authStorage';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Frontend-only demo auth (no backend yet): accounts and the session live in
// localStorage via src/lib/authStorage.js, which is the single source of
// truth. Passwords are never stored or verified — real authentication
// requires a backend. See the security note in authStorage.js.
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUser(loadSession(localStorage));
    setLoading(false);
  }, []);

  const login = async (email) => {
    setLoading(true);
    try {
      const result = authenticateUser(localStorage, email);
      if (result.success) setUser(result.user);
      return result;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (userData) => {
    setLoading(true);
    try {
      const result = registerUser(localStorage, userData);
      if (result.success) setUser(result.user);
      return result;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    clearSession(localStorage);
    setUser(null);
  };

  // Accepts either { profile: {...} } / { company: {...} } (onboarding) or a
  // flat patch merged into the current profile/company (legacy callers).
  const updateProfile = async (profileData) => {
    if (!user) return { success: false, error: 'אין משתמש מחובר' };
    setLoading(true);
    try {
      const patch =
        profileData.profile || profileData.company
          ? profileData
          : user.type === 'seeker'
            ? { profile: profileData }
            : { company: profileData };
      const updatedUser = updateStoredUser(localStorage, user.email, patch);
      if (!updatedUser) return { success: false, error: 'החשבון לא נמצא' };
      setUser(updatedUser);
      return { success: true, user: updatedUser };
    } finally {
      setLoading(false);
    }
  };

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    updateProfile,
    isAuthenticated: !!user,
    isSeeker: user?.type === 'seeker',
    isEmployer: user?.type === 'employer',
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
