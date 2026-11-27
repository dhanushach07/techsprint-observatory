'use client';

import { createContext, useContext, useState, useCallback } from 'react';

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState({
    name: 'Alex Mercer',
    email: 'alex.mercer@cyber-ops.internal',
    role: 'Lead Security Analyst',
    badgeId: 'SEC-8942',
    department: 'Threat Response Division',
    avatar: '🛡️',
  });
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  const login = useCallback((name, role, badgeId) => {
    setUser((prev) => ({
      ...prev,
      name: name || 'Security Analyst',
      role: role || 'Junior Analyst',
      badgeId: badgeId || `SEC-${Math.floor(1000 + Math.random() * 9000)}`,
    }));
    setIsAuthenticated(true);
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
  }, []);

  const switchRole = useCallback((newRole) => {
    setUser((prev) => ({ ...prev, role: newRole }));
  }, []);

  const value = {
    user,
    isAuthenticated,
    login,
    logout,
    switchRole,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}

