import { supabase } from '~/lib/supabase';

export interface DbDepartment {
  id: string;
  company_id: string;
  name: string;
  description: string;
  head: string;
  status: 'active' | 'inactive';
  created_at: string;
  employee_count?: number;
}

export async function getDepartments(companyId: string): Promise<DbDepartment[]> {
  const { data, error } = await supabase
    .from('departments')
    .select('*')
    .eq('company_id', companyId)
    .order('created_at', { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as DbDepartment[];
}

export async function upsertDepartment(
  dept: Partial<DbDepartment> & { company_id: string; name: string }
): Promise<DbDepartment> {
  if (dept.id) {
    const { id, ...rest } = dept;
    const { data, error } = await supabase
      .from('departments')
      .update(rest)
      .eq('id', id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data as DbDepartment;
  }
  const { data, error } = await supabase
    .from('departments')
    .insert(dept)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data as DbDepartment;
}

export async function deleteDepartment(id: string): Promise<void> {
  const { error } = await supabase.from('departments').delete().eq('id', id);
  if (error) throw new Error(error.message);
}
