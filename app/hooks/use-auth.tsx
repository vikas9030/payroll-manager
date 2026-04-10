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

// Runtime credentials store — persists for the browser session
interface Credential {
  user: AuthUser;
  password: string;
}

const runtimeCredentials: Map<string, Credential> = new Map();

export function registerCredential(user: AuthUser, password: string) {
  runtimeCredentials.set(user.email.toLowerCase(), { user, password });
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
  /** Attempt login; returns the resolved AuthUser on success, null on failure */
  login: (email: string, password?: string) => AuthUser | null;
  logout: () => void;
  /** Register a new user account that can log in immediately */
  createUser: (user: AuthUser, password: string) => void;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  login: () => null,
  logout: () => {},
  createUser: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => readSession());

  const login = useCallback((email: string, password?: string): AuthUser | null => {
    const key = email.toLowerCase();

    // Check runtime-created accounts first
    const runtime = runtimeCredentials.get(key);
    if (runtime) {
      // For runtime accounts require password match
      if (password !== undefined && runtime.password !== password) return null;
      setUser(runtime.user);
      writeSession(runtime.user);
      return runtime.user;
    }

    // Built-in demo accounts (accept any password)
    const matched = DEMO_USERS[key] ?? (key === 'admin@techcorp.in' ? DEFAULT_ADMIN : null);
    if (matched) {
      setUser(matched);
      writeSession(matched);
      return matched;
    }

    // Fallback — treat as company admin (original behaviour)
    setUser(DEFAULT_ADMIN);
    writeSession(DEFAULT_ADMIN);
    return DEFAULT_ADMIN;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    writeSession(null);
  }, []);

  const createUser = useCallback((newUser: AuthUser, password: string) => {
    registerCredential(newUser, password);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, createUser }}>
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
