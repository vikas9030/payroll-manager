import { createContext, useContext, useState, useCallback } from 'react';
import type { UserRole } from '~/data/mock-data';

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  company: string;
  avatar: null;
}

const DEMO_USERS: Record<string, AuthUser> = {
  'super@paymaster.in': {
    id: 0,
    name: 'Rohan Mehta',
    email: 'super@paymaster.in',
    role: 'super_admin',
    company: 'PayMaster Platform',
    avatar: null,
  },
  'employee@techcorp.in': {
    id: 2,
    name: 'Priya Nair',
    email: 'employee@techcorp.in',
    role: 'employee',
    company: 'TechCorp Solutions Pvt Ltd',
    avatar: null,
  },
  'hr@techcorp.in': {
    id: 3,
    name: 'Sneha Patel',
    email: 'hr@techcorp.in',
    role: 'hr_manager',
    company: 'TechCorp Solutions Pvt Ltd',
    avatar: null,
  },
  'accountant@techcorp.in': {
    id: 4,
    name: 'Vikram Joshi',
    email: 'accountant@techcorp.in',
    role: 'accountant',
    company: 'TechCorp Solutions Pvt Ltd',
    avatar: null,
  },
};

const DEFAULT_ADMIN: AuthUser = {
  id: 1,
  name: 'Arjun Sharma',
  email: 'admin@techcorp.in',
  role: 'company_admin',
  company: 'TechCorp Solutions Pvt Ltd',
  avatar: null,
};

const SESSION_KEY = 'paymaster_session';

function readSession(): AuthUser | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

function writeSession(user: AuthUser | null) {
  try {
    if (user) sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
    else sessionStorage.removeItem(SESSION_KEY);
  } catch { /* noop */ }
}

interface AuthContextValue {
  user: AuthUser | null;
  login: (email: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  login: () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => readSession());

  const login = useCallback((email: string) => {
    const matched = DEMO_USERS[email.toLowerCase()] ?? DEFAULT_ADMIN;
    setUser(matched);
    writeSession(matched);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    writeSession(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

/** Returns the active user, falling back to the default admin for convenience. */
export function useCurrentUser(): AuthUser {
  const { user } = useAuth();
  return user ?? DEFAULT_ADMIN;
}
