import { supabase } from '~/lib/supabase';

export type CompanyStatus = 'active' | 'trial' | 'inactive' | 'suspended';

export interface DbCompany {
  id: string;
  name: string;
  legal_name: string;
  email: string;
  phone: string;
  gst: string;
  pan: string;
  city: string;
  state: string;
  plan_name: string;
  employee_count: number;
  monthly_revenue: number;
  status: CompanyStatus;
  since: string;
  branding: Record<string, string>;
  payslip_config: Record<string, unknown>;
  created_at: string;
}

export async function getCompanies(): Promise<DbCompany[]> {
  const { data, error } = await supabase
    .from('companies')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as DbCompany[];
}

export async function getCompanyById(id: string): Promise<DbCompany | null> {
  const { data, error } = await supabase
    .from('companies')
    .select('*')
    .eq('id', id)
    .single();
  if (error) return null;
  return data as DbCompany;
}

export async function updateCompany(
  id: string,
  fields: Partial<Omit<DbCompany, 'id' | 'created_at'>>
): Promise<DbCompany> {
  const { data, error } = await supabase
    .from('companies')
    .update(fields)
    .eq('id', id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data as DbCompany;
}

export async function toggleCompanyStatus(id: string, current: CompanyStatus): Promise<void> {
  const next: CompanyStatus = current === 'active' ? 'suspended' : 'active';
  const { error } = await supabase.from('companies').update({ status: next }).eq('id', id);
  if (error) throw new Error(error.message);
}

export async function deleteCompanyById(id: string): Promise<void> {
  const { error } = await supabase.from('companies').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export function formatPrice(amount: number): string {
  return '\u20B9' + amount.toLocaleString('en-IN');
}

export async function updateCompanyBranding(
  id: string,
  branding: Record<string, unknown>
): Promise<void> {
  const { error } = await supabase.from('companies').update({ branding }).eq('id', id);
  if (error) throw new Error(error.message);
}

export async function getPlatformSettings(): Promise<{ app_name: string; logo_url: string }> {
  const { data, error } = await supabase
    .from('platform_settings')
    .select('app_name, logo_url')
    .eq('id', 1)
    .single();
  if (error) return { app_name: 'PayMaster', logo_url: '' };
  return data as { app_name: string; logo_url: string };
}

export async function updatePlatformSettings(
  settings: { app_name?: string; logo_url?: string }
): Promise<void> {
  const { error } = await supabase
    .from('platform_settings')
    .update({ ...settings, updated_at: new Date().toISOString() })
    .eq('id', 1);
  if (error) throw new Error(error.message);
}
