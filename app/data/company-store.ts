/**
 * Shared runtime store for companies managed by the super admin.
 */

export type CompanyStatus = 'active' | 'trial' | 'inactive' | 'suspended';

export interface CompanyBranding {
  appName: string;
  logoUrl: string;
  primaryColor: string;
  accentColor: string;
  sidebarColor: string;
}

export const DEFAULT_BRANDING: CompanyBranding = {
  appName: 'PayMaster',
  logoUrl: '',
  primaryColor: '#4f46e5',
  accentColor: '#7c3aed',
  sidebarColor: '#0f0e2e',
};

export interface PayslipConfig {
  headerText: string;
  footerText: string;
  primaryColor: string;
  logoUrl: string;
  showCompanyAddress: boolean;
  showBankDetails: boolean;
  signatureText: string;
}

export const DEFAULT_PAYSLIP_CONFIG: PayslipConfig = {
  headerText: 'SALARY PAYSLIP',
  footerText: 'This is a computer-generated payslip and does not require a signature.',
  primaryColor: '#4f46e5',
  logoUrl: '',
  showCompanyAddress: true,
  showBankDetails: true,
  signatureText: 'Authorised Signatory',
};

export interface Company {
  id: number;
  name: string;
  legalName: string;
  email: string;
  phone: string;
  gst: string;
  pan: string;
  city: string;
  state: string;
  plan: string;
  employees: number;
  monthlyRevenue: number;
  status: CompanyStatus;
  since: string;
  branding?: CompanyBranding;
  payslipConfig?: PayslipConfig;
}

let companies: Company[] = [
  { id: 1, name: 'TechCorp Solutions', legalName: 'TechCorp Solutions Pvt Ltd', email: 'info@techcorp.in', phone: '+91 98765 43210', gst: '27AAAPL1234C1Z5', pan: 'AAAPL1234C', city: 'Mumbai', state: 'Maharashtra', plan: 'Professional', employees: 142, monthlyRevenue: 9999, status: 'active', since: 'Jan 2024' },
  { id: 2, name: 'Sunrise Retail', legalName: 'Sunrise Retail Ltd', email: 'info@sunriseretail.in', phone: '+91 88765 12340', gst: '06AAALC1234A1ZH', pan: 'AAALC1234A', city: 'Delhi', state: 'Delhi', plan: 'Starter', employees: 22, monthlyRevenue: 4999, status: 'active', since: 'Mar 2024' },
  { id: 3, name: 'BuildCo Infra', legalName: 'BuildCo Infrastructure Pvt Ltd', email: 'ops@buildco.in', phone: '+91 99001 22334', gst: '29AABCB1234C1ZD', pan: 'AABCB1234C', city: 'Bengaluru', state: 'Karnataka', plan: 'Enterprise', employees: 387, monthlyRevenue: 24999, status: 'active', since: 'Jun 2023' },
  { id: 4, name: 'QuickMart Foods', legalName: 'QuickMart Foods LLP', email: 'admin@quickmart.in', phone: '+91 77654 33221', gst: '', pan: 'AABCQ1234D', city: 'Pune', state: 'Maharashtra', plan: 'Starter', employees: 18, monthlyRevenue: 0, status: 'trial', since: 'Jun 2025' },
  { id: 5, name: 'DevStream Labs', legalName: 'DevStream Labs Pvt Ltd', email: 'info@devstream.in', phone: '+91 98001 55667', gst: '24AABCD1234A1ZE', pan: 'AABCD1234A', city: 'Ahmedabad', state: 'Gujarat', plan: 'Professional', employees: 67, monthlyRevenue: 9999, status: 'active', since: 'Oct 2024' },
  { id: 6, name: 'Sharma & Co.', legalName: 'Sharma & Co. LLP', email: 'contact@sharmaandco.in', phone: '+91 91234 56789', gst: '', pan: 'AADCS1234B', city: 'Jaipur', state: 'Rajasthan', plan: 'Starter', employees: 0, monthlyRevenue: 0, status: 'inactive', since: 'Apr 2025' },
];

export function getCompanies(): Company[] {
  return companies.slice();
}

export function getCompanyById(id: number): Company | undefined {
  return companies.find(c => c.id === id);
}

export function upsertCompany(company: Omit<Company, 'id'> & { id?: number }): Company {
  if (company.id) {
    companies = companies.map(c => c.id === company.id ? { ...c, ...company, id: c.id } : c);
    return companies.find(c => c.id === company.id)!;
  }
  const now = new Date();
  const since = now.toLocaleString('en-IN', { month: 'short', year: 'numeric' });
  const newCompany: Company = { ...company, id: Date.now(), since, employees: 0, monthlyRevenue: 0 };
  companies = [...companies, newCompany];
  return newCompany;
}

export function updateCompanyBranding(id: number, branding: CompanyBranding): void {
  companies = companies.map(c => c.id === id ? { ...c, branding } : c);
}

export function getCompanyBranding(id: number): CompanyBranding {
  const company = companies.find(c => c.id === id);
  return company?.branding ?? { ...DEFAULT_BRANDING };
}

export function updatePayslipConfig(id: number, config: PayslipConfig): void {
  companies = companies.map(c => c.id === id ? { ...c, payslipConfig: config } : c);
}

export function getPayslipConfig(id: number): PayslipConfig {
  const company = companies.find(c => c.id === id);
  return company?.payslipConfig ?? { ...DEFAULT_PAYSLIP_CONFIG };
}

export function toggleCompanyStatus(id: number): void {
  companies = companies.map(c => {
    if (c.id !== id) return c;
    const next: CompanyStatus = c.status === 'active' ? 'suspended' : 'active';
    return { ...c, status: next };
  });
}

export function deleteCompany(id: number): void {
  companies = companies.filter(c => c.id !== id);
}

export function getActiveCompanyCount(): number {
  return companies.filter(c => c.status === 'active').length;
}

export function getTotalMonthlyRevenue(): number {
  return companies.reduce((sum, c) => sum + c.monthlyRevenue, 0);
}

export function formatPrice(amount: number): string {
  return '\u20B9' + amount.toLocaleString('en-IN');
}
