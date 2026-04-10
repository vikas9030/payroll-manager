/**
 * Super admin operations: create company + admin user via Supabase Admin API edge function.
 * Since we cannot use the service role key client-side, we call an Edge Function
 * that runs with elevated permissions.
 */
import { supabase } from '~/lib/supabase';
import type { DbCompany } from './company.service';

export interface CreateCompanyPayload {
  companyName: string;
  legalName: string;
  email: string;
  phone: string;
  gst: string;
  pan: string;
  city: string;
  state: string;
  planName: string;
  status: string;
  adminName: string;
  adminPassword: string;
}

export interface CreateCompanyResult {
  company: DbCompany;
  adminEmail: string;
  adminPassword: string;
  companyId: string;
}

export async function createCompanyWithAdmin(
  payload: CreateCompanyPayload
): Promise<CreateCompanyResult> {
  const { data, error } = await supabase.functions.invoke('create-company', {
    body: payload,
  });
  if (error) throw new Error(error.message);
  if (data.error) throw new Error(data.error);
  return data as CreateCompanyResult;
}

export async function adminResetPassword(
  userEmail: string,
  newPassword: string
): Promise<void> {
  const { data, error } = await supabase.functions.invoke('reset-user-password', {
    body: { email: userEmail, password: newPassword },
  });
  if (error) throw new Error(error.message);
  if (data?.error) throw new Error(data.error);
}
