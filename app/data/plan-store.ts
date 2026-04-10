/**
 * Shared runtime store for subscription plans.
 * Module-level state persists for the browser session.
 */

export interface Plan {
  id: number;
  name: string;
  code: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  setupFee: number;
  trialDays: number;
  employeeLimit: number;
  status: 'active' | 'inactive';
}

let plans: Plan[] = [
  { id: 1, name: 'Starter', code: 'STARTER', description: 'For small teams getting started.', monthlyPrice: 4999, yearlyPrice: 49999, setupFee: 0, trialDays: 14, employeeLimit: 25, status: 'active' },
  { id: 2, name: 'Professional', code: 'PRO', description: 'For growing businesses.', monthlyPrice: 9999, yearlyPrice: 99999, setupFee: 0, trialDays: 14, employeeLimit: 100, status: 'active' },
  { id: 3, name: 'Enterprise', code: 'ENTERPRISE', description: 'Unlimited scale for large enterprises.', monthlyPrice: 24999, yearlyPrice: 249999, setupFee: 0, trialDays: 0, employeeLimit: 9999, status: 'active' },
  { id: 4, name: 'Legacy Basic', code: 'BASIC_LEGACY', description: 'Legacy plan — no longer sold.', monthlyPrice: 2999, yearlyPrice: 29999, setupFee: 0, trialDays: 0, employeeLimit: 15, status: 'inactive' },
];

export function getPlans(): Plan[] {
  return plans.slice();
}

export function getPlanById(id: number): Plan | undefined {
  return plans.find(p => p.id === id);
}

export function upsertPlan(plan: Omit<Plan, 'id'> & { id?: number }): Plan {
  if (plan.id) {
    plans = plans.map(p => p.id === plan.id ? { ...p, ...plan, id: p.id } : p);
    return plans.find(p => p.id === plan.id)!;
  }
  const newPlan: Plan = { ...plan, id: Date.now() };
  plans = [...plans, newPlan];
  return newPlan;
}

export function deletePlan(id: number): void {
  plans = plans.filter(p => p.id !== id);
}

export function togglePlanStatus(id: number): void {
  plans = plans.map(p =>
    p.id === id ? { ...p, status: p.status === 'active' ? 'inactive' : 'active' } : p
  );
}

export function getActivePlans(): Plan[] {
  return plans.filter(p => p.status === 'active');
}

export function formatPrice(amount: number): string {
  return '\u20B9' + amount.toLocaleString('en-IN');
}
