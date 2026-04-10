import { supabase } from '~/lib/supabase';

export interface DbPlan {
  id: string;
  name: string;
  code: string;
  description: string;
  monthly_price: number;
  yearly_price: number;
  setup_fee: number;
  trial_days: number;
  employee_limit: number;
  status: 'active' | 'inactive';
  created_at: string;
}

export async function getPlans(): Promise<DbPlan[]> {
  const { data, error } = await supabase
    .from('plans')
    .select('*')
    .order('monthly_price', { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as DbPlan[];
}

export async function getActivePlans(): Promise<DbPlan[]> {
  const { data, error } = await supabase
    .from('plans')
    .select('*')
    .eq('status', 'active')
    .order('monthly_price', { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as DbPlan[];
}

export async function upsertPlan(
  plan: Omit<DbPlan, 'id' | 'created_at'> & { id?: string }
): Promise<DbPlan> {
  if (plan.id) {
    const { id, ...rest } = plan;
    const { data, error } = await supabase
      .from('plans')
      .update(rest)
      .eq('id', id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data as DbPlan;
  }
  const { data, error } = await supabase
    .from('plans')
    .insert(plan)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data as DbPlan;
}

export async function deletePlan(id: string): Promise<void> {
  const { error } = await supabase.from('plans').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function togglePlanStatus(id: string, current: 'active' | 'inactive'): Promise<void> {
  const next = current === 'active' ? 'inactive' : 'active';
  const { error } = await supabase.from('plans').update({ status: next }).eq('id', id);
  if (error) throw new Error(error.message);
}

export function formatPrice(amount: number): string {
  return '\u20B9' + amount.toLocaleString('en-IN');
}
