import { supabase } from '~/lib/supabase';
import type { DbUser } from './auth.service';

export async function getCompanyUsers(companyId: string): Promise<DbUser[]> {
  const { data, error } = await supabase
    .from('company_users')
    .select('*')
    .eq('company_id', companyId)
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as DbUser[];
}

export async function updateCompanyUser(
  id: string,
  fields: Partial<Pick<DbUser, 'name' | 'email' | 'phone' | 'role' | 'status'>>
): Promise<void> {
  const { error } = await supabase.from('company_users').update(fields).eq('id', id);
  if (error) throw new Error(error.message);
}

export async function deactivateUser(id: string): Promise<void> {
  await updateCompanyUser(id, { status: 'inactive' });
}
