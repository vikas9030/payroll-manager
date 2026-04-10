import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { UserRole } from '~/data/mock-data';
import { signIn, signOut, getCurrentDbUser } from '~/services/auth.service';
import { supabase } from '~/lib/supabase';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  company: string;
  companyId: string | null;
  avatar: null;
  assignedDepartmentIds: string[];
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<AuthUser | null>;
  logout: () => Promise<void>;
  /** Legacy compat: create user is now handled via edge functions */
  createUser: (user: AuthUser, password: string) => void;
  refreshDepartments: () => void;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: true,
  login: async () => null,
  logout: async () => {},
  createUser: () => {},
  refreshDepartments: () => {},
});

function mapDbUserToAuthUser(dbUser: Awaited<ReturnType<typeof getCurrentDbUser>>): AuthUser | null {
  if (!dbUser) return null;
  return {
    id: dbUser.id,
    name: dbUser.name,
    email: dbUser.email,
    role: dbUser.role as UserRole,
    company: dbUser.companyName ?? 'PayMaster Platform',
    companyId: dbUser.company_id,
    avatar: null,
    assignedDepartmentIds: [],
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Restore session on mount
  useEffect(() => {
    let mounted = true;
    getCurrentDbUser().then(dbUser => {
      if (mounted) {
        setUser(mapDbUserToAuthUser(dbUser));
        setLoading(false);
      }
    }).catch(() => {
      if (mounted) setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        setUser(null);
        setLoading(false);
        return;
      }
      getCurrentDbUser().then(dbUser => {
        setUser(mapDbUserToAuthUser(dbUser));
        setLoading(false);
      }).catch(() => setLoading(false));
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<AuthUser | null> => {
    setLoading(true);
    try {
      const result = await signIn(email, password);
      const authUser: AuthUser = {
        id: result.user.id,
        name: result.user.name,
        email: result.user.email,
        role: result.user.role as UserRole,
        company: result.companyName,
        companyId: result.user.company_id,
        avatar: null,
        assignedDepartmentIds: [],
      };
      setUser(authUser);
      return authUser;
    } catch {
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    await signOut();
    setUser(null);
  }, []);

  // Legacy no-op stubs for components not yet migrated
  const createUser = useCallback(() => {}, []);
  const refreshDepartments = useCallback(() => {}, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, createUser, refreshDepartments }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

/** Returns the active user. Falls back to a minimal placeholder during loading. */
export function useCurrentUser(): AuthUser {
  const { user } = useAuth();
  return user ?? {
    id: '',
    name: 'Guest',
    email: '',
    role: 'employee',
    company: '',
    companyId: null,
    avatar: null,
    assignedDepartmentIds: [],
  };
}
