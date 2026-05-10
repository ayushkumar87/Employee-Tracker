import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';

const ProfileContext = createContext(null);

const PROFILE_KEY = (email) => `rewardai_profile_${email?.toLowerCase()}`;

const DEFAULT_PROFILE = {
  phone: '',
  department: 'Engineering',
  designation: 'Software Engineer',
  bio: '',
  skills: [],
  socialLinks: { linkedin: '', github: '', twitter: '' },
  avatar: null, // base64 or URL
  // Stats (simulate live data)
  rewardLevel: 'Gold',
  attendancePercent: 94,
  aiScore: 88,
  rewardPoints: 4820,
  streakDays: 12,
  profileCompletion: 40,
  notifications: 3,
  isOnline: true,
  badges: ['Speed Demon', 'Team Hero', 'Punctuality Star'],
};

export const ProfileProvider = ({ children }) => {
  const { user, logout: authLogout } = useAuth();
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [darkMode, setDarkMode] = useState(false);
  const [toastMsg, setToastMsg] = useState(null); // { type: 'success'|'error', text }

  // Load profile when user changes
  useEffect(() => {
    if (!user?.email) { setProfile(DEFAULT_PROFILE); return; }
    const saved = localStorage.getItem(PROFILE_KEY(user.email));
    if (saved) {
      try { setProfile({ ...DEFAULT_PROFILE, ...JSON.parse(saved) }); }
      catch { setProfile(DEFAULT_PROFILE); }
    } else {
      // Pre-fill name/email from auth
      setProfile({ ...DEFAULT_PROFILE });
    }
  }, [user?.email]);

  // Dark mode sync
  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  const computeCompletion = (p, u) => {
    const fields = [
      u?.name, u?.email, p.phone, p.department,
      p.designation, p.bio, p.avatar,
      p.skills?.length > 0,
      p.socialLinks?.linkedin || p.socialLinks?.github,
    ];
    const filled = fields.filter(Boolean).length;
    return Math.round((filled / fields.length) * 100);
  };

  const updateProfile = useCallback((updates) => {
    setProfile((prev) => {
      const next = { ...prev, ...updates };
      next.profileCompletion = computeCompletion(next, user);
      if (user?.email) {
        localStorage.setItem(PROFILE_KEY(user.email), JSON.stringify(next));
      }
      return next;
    });
    showToast('success', 'Profile updated successfully!');
  }, [user]);

  const showToast = (type, text) => {
    setToastMsg({ type, text });
    setTimeout(() => setToastMsg(null), 3500);
  };

  const logout = () => {
    authLogout();
    showToast('success', 'Logged out successfully!');
  };

  const clearNotifications = () => {
    setProfile((prev) => {
      const next = { ...prev, notifications: 0 };
      if (user?.email) localStorage.setItem(PROFILE_KEY(user.email), JSON.stringify(next));
      return next;
    });
  };

  return (
    <ProfileContext.Provider value={{
      profile, updateProfile,
      darkMode, setDarkMode,
      toastMsg, showToast,
      logout,
      clearNotifications,
    }}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => useContext(ProfileContext);
