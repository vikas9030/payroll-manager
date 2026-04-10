import { supabase } from '~/lib/supabase';
import type { UserRole } from '~/data/mock-data';

export interface DbUser {
  id: string;
  auth_id: string | null;
  company_id: string | null;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  status: string;
  last_login_at: string | null;
  created_at: string;
}

export interface LoginResult {
  user: DbUser;
  companyName: string;
}

export async function signIn(email: string, password: string): Promise<LoginResult> {
  const { data: authData, error: authError } = await supabase.auth.signInWithPassword({ email, password });
  if (authError || !authData.user) throw new Error(authError?.message ?? 'Login failed');

  const { data: cu, error: cuError } = await supabase
    .from('company_users')
    .select('*, companies(name)')
    .eq('auth_id', authData.user.id)
    .single();

  if (cuError || !cu) throw new Error('User account not found in platform.');

  // Update last_login_at
  await supabase
    .from('company_users')
    .update({ last_login_at: new Date().toISOString() })
    .eq('id', cu.id);

  const companyName = (cu as any).companies?.name ?? 'PayMaster Platform';
  const { companies: _c, ...userFields } = cu as any;

  return { user: userFields as DbUser, companyName };
}

export async function signOut(): Promise<void> {
  await supabase.auth.signOut();
}

export async function getCurrentSession() {
  const { data } = await supabase.auth.getSession();
  return data.session;
}

export async function getCurrentDbUser(): Promise<(DbUser & { companyName: string }) | null> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: cu } = await supabase
    .from('company_users')
    .select('*, companies(name)')
    .eq('auth_id', user.id)
    .single();

  if (!cu) return null;
  const companyName = (cu as any).companies?.name ?? 'PayMaster Platform';
  const { companies: _c, ...rest } = cu as any;
  return { ...rest, companyName };
}

export async function updatePassword(newPassword: string): Promise<void> {
  const { error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) throw new Error(error.message);
}
