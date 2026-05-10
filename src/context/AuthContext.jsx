import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// Default admin credentials (in production, validate against backend/bcrypt)
const ADMIN_CREDENTIALS = {
  email: 'admin@rewardai.com',
  password: 'Admin@12345',
  role: 'SUPER_ADMIN',
  name: 'Super Admin',
  id: 'admin_001'
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('rewardai_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // Employee login
  const login = async (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password) {
          // Look up the name saved during registration; fall back to email prefix
          const savedName = localStorage.getItem(`rewardai_name_${email.toLowerCase()}`);
          const displayName = savedName || email.split('@')[0];
          const userData = { 
            email, 
            role: 'EMPLOYEE', 
            name: displayName,
            id: Math.random().toString(36).substr(2, 9) 
          };
          setUser(userData);
          localStorage.setItem('rewardai_user', JSON.stringify(userData));
          resolve(userData);
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 1500);
    });
  };

  // Admin login — validates against hardcoded SUPER_ADMIN credentials
  const adminLogin = async (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (
          email === ADMIN_CREDENTIALS.email && 
          password === ADMIN_CREDENTIALS.password
        ) {
          const adminData = {
            email: ADMIN_CREDENTIALS.email,
            role: ADMIN_CREDENTIALS.role,
            name: ADMIN_CREDENTIALS.name,
            id: ADMIN_CREDENTIALS.id,
            loginTime: new Date().toISOString()
          };
          setUser(adminData);
          localStorage.setItem('rewardai_user', JSON.stringify(adminData));
          resolve(adminData);
        } else {
          reject(new Error('Invalid admin credentials. Access denied.'));
        }
      }, 1200);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('rewardai_user');
  };

  const isAdmin = user?.role === 'SUPER_ADMIN';
  const isEmployee = user?.role === 'EMPLOYEE';

  return (
    <AuthContext.Provider value={{ user, login, adminLogin, logout, loading, isAdmin, isEmployee }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
