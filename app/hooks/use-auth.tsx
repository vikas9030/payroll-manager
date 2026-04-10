import { createContext, useContext, useState, useCallback } from 'react';
import type { UserRole } from '~/data/mock-data';
import { getHrDepartmentIds, registerHrUser } from '~/data/department-store';

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  company: string;
  avatar: null;
  /** Department IDs this HR user is assigned to (empty for non-HR roles) */
  assignedDepartmentIds: number[];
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
    assignedDepartmentIds: [],
  },
  'employee@techcorp.in': {
    id: 2,
    name: 'Priya Nair',
    email: 'employee@techcorp.in',
    role: 'employee',
    company: 'TechCorp Solutions Pvt Ltd',
    avatar: null,
    assignedDepartmentIds: [],
  },
  'hr@techcorp.in': {
    id: 3,
    name: 'Sneha Patel',
    email: 'hr@techcorp.in',
    role: 'hr_manager',
    company: 'TechCorp Solutions Pvt Ltd',
    avatar: null,
    assignedDepartmentIds: [],
  },
  'accountant@techcorp.in': {
    id: 4,
    name: 'Vikram Joshi',
    email: 'accountant@techcorp.in',
    role: 'accountant',
    company: 'TechCorp Solutions Pvt Ltd',
    avatar: null,
    assignedDepartmentIds: [],
  },
};

const DEFAULT_ADMIN: AuthUser = {
  id: 1,
  name: 'Arjun Sharma',
  email: 'admin@techcorp.in',
  role: 'company_admin',
  company: 'TechCorp Solutions Pvt Ltd',
  avatar: null,
  assignedDepartmentIds: [],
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
  /** Refresh assigned departments for the currently logged-in HR user */
  refreshDepartments: () => void;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  login: () => null,
  logout: () => {},
  createUser: () => {},
  refreshDepartments: () => {},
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
      const resolved: AuthUser = {
        ...runtime.user,
        assignedDepartmentIds: runtime.user.role === 'hr_manager'
          ? getHrDepartmentIds(runtime.user.id)
          : [],
      };
      setUser(resolved);
      writeSession(resolved);
      return resolved;
    }

    // Built-in demo accounts (accept any password)
    const base = DEMO_USERS[key] ?? (key === 'admin@techcorp.in' ? DEFAULT_ADMIN : null);
    if (base) {
      const matched: AuthUser = {
        ...base,
        assignedDepartmentIds: base.role === 'hr_manager'
          ? getHrDepartmentIds(base.id)
          : [],
      };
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
    if (newUser.role === 'hr_manager') {
      registerHrUser({ id: newUser.id, name: newUser.name, email: newUser.email });
    }
  }, []);

  const refreshDepartments = useCallback(() => {
    setUser(prev => {
      if (!prev || prev.role !== 'hr_manager') return prev;
      const updated = { ...prev, assignedDepartmentIds: getHrDepartmentIds(prev.id) };
      writeSession(updated);
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, createUser, refreshDepartments }}>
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
