// Mock data for PayMaster SaaS platform

export type UserRole = 'super_admin' | 'company_admin' | 'hr_manager' | 'payroll_officer' | 'accountant' | 'employee' | 'finance_manager';

export const CURRENT_USER = {
  id: 1,
  name: 'Arjun Sharma',
  email: 'arjun@techcorp.in',
  role: 'company_admin' as UserRole,
  company: 'TechCorp Solutions Pvt Ltd',
  avatar: null,
};

export const NAV_ITEMS = [
  {
    section: 'OVERVIEW',
    items: [
      { label: 'Dashboard', path: '/company/dashboard', icon: 'LayoutDashboard' },
    ],
  },
  {
    section: 'HR MANAGEMENT',
    items: [
      { label: 'Employees', path: '/company/employees', icon: 'Users' },
      { label: 'Departments', path: '/company/departments', icon: 'Building2' },
      { label: 'Designations', path: '/company/designations', icon: 'Briefcase' },
      { label: 'Attendance', path: '/company/attendance', icon: 'Clock' },
      { label: 'Leave Management', path: '/company/leaves', icon: 'CalendarDays' },
    ],
  },
  {
    section: 'PAYROLL',
    items: [
      { label: 'Salary Structures', path: '/company/salary-structures', icon: 'Layers' },
      { label: 'Payroll Processing', path: '/company/payroll', icon: 'Calculator' },
      { label: 'Payslips', path: '/company/payslips', icon: 'FileText' },
      { label: 'Payout Tracking', path: '/company/payouts', icon: 'Banknote' },
    ],
  },
  {
    section: 'BILLING',
    items: [
      { label: 'Subscriptions', path: '/company/billing', icon: 'CreditCard' },
      { label: 'Invoices', path: '/company/invoices', icon: 'Receipt' },
      { label: 'Payments', path: '/company/payments', icon: 'DollarSign' },
    ],
  },
  {
    section: 'OPERATIONS',
    items: [
      { label: 'Contacts', path: '/company/contacts', icon: 'Contact' },
      { label: 'Reports', path: '/company/reports', icon: 'BarChart3' },
      { label: 'Notifications', path: '/company/notifications', icon: 'Bell' },
      { label: 'Audit Logs', path: '/company/audit-logs', icon: 'Shield' },
    ],
  },
  {
    section: 'SETTINGS',
    items: [
      { label: 'Users', path: '/company/users', icon: 'UserCog' },
      { label: 'Settings', path: '/company/settings', icon: 'Settings' },
    ],
  },
];

export const SUPER_ADMIN_NAV = [
  {
    section: 'PLATFORM',
    items: [
      { label: 'Dashboard', path: '/super-admin/dashboard', icon: 'LayoutDashboard' },
      { label: 'Companies', path: '/super-admin/companies', icon: 'Building2' },
      { label: 'Plans', path: '/super-admin/plans', icon: 'Package' },
    ],
  },
];

export const EMPLOYEE_NAV = [
  {
    section: 'MY PORTAL',
    items: [
      { label: 'Dashboard', path: '/employee/dashboard', icon: 'LayoutDashboard' },
      { label: 'My Attendance', path: '/employee/attendance', icon: 'Clock' },
      { label: 'My Leaves', path: '/employee/leaves', icon: 'CalendarDays' },
      { label: 'My Payslips', path: '/employee/payslips', icon: 'FileText' },
      { label: 'Notices', path: '/employee/notices', icon: 'Bell' },
      { label: 'Settings', path: '/employee/settings', icon: 'Settings' },
    ],
  },
];

export const HR_MANAGER_NAV = [
  {
    section: 'OVERVIEW',
    items: [
      { label: 'Dashboard', path: '/hr/dashboard', icon: 'LayoutDashboard' },
    ],
  },
  {
    section: 'HR MANAGEMENT',
    items: [
      { label: 'Employees', path: '/company/employees', icon: 'Users' },
      { label: 'Departments', path: '/company/departments', icon: 'Building2' },
      { label: 'Designations', path: '/company/designations', icon: 'Briefcase' },
      { label: 'Attendance', path: '/company/attendance', icon: 'Clock' },
      { label: 'Leave Management', path: '/company/leaves', icon: 'CalendarDays' },
    ],
  },
  {
    section: 'REPORTS',
    items: [
      { label: 'Reports & Analytics', path: '/company/reports', icon: 'BarChart3' },
      { label: 'Notifications', path: '/company/notifications', icon: 'Bell' },
    ],
  },
];

export const ACCOUNTANT_NAV = [
  {
    section: 'OVERVIEW',
    items: [
      { label: 'Dashboard', path: '/accountant/dashboard', icon: 'LayoutDashboard' },
    ],
  },
  {
    section: 'PAYROLL & FINANCE',
    items: [
      { label: 'Salary Structures', path: '/company/salary-structures', icon: 'Layers' },
      { label: 'Payroll Processing', path: '/company/payroll', icon: 'Calculator' },
      { label: 'Payslips', path: '/company/payslips', icon: 'FileText' },
      { label: 'Payout Tracking', path: '/company/payouts', icon: 'Banknote' },
    ],
  },
  {
    section: 'BILLING',
    items: [
      { label: 'Invoices', path: '/company/invoices', icon: 'Receipt' },
      { label: 'Payments', path: '/company/payments', icon: 'DollarSign' },
    ],
  },
  {
    section: 'REPORTS',
    items: [
      { label: 'Reports & Analytics', path: '/company/reports', icon: 'BarChart3' },
    ],
  },
];

export const BREADCRUMB_MAP: Record<string, string[]> = {
  '/': ['Home'],
  '/login': ['Login'],
  '/signup': ['Sign Up'],
  '/super-admin/dashboard': ['Super Admin', 'Dashboard'],
  '/super-admin/companies': ['Super Admin', 'Companies'],
  '/super-admin/plans': ['Super Admin', 'Plans'],
  '/company/dashboard': ['Company', 'Dashboard'],
  '/company/employees': ['Company', 'Employees'],
  '/company/departments': ['Company', 'Departments'],
  '/company/designations': ['Company', 'Designations'],
  '/company/attendance': ['Company', 'Attendance'],
  '/company/leaves': ['Company', 'Leave Management'],
  '/company/salary-structures': ['Company', 'Salary Structures'],
  '/company/payroll': ['Company', 'Payroll Processing'],
  '/company/payslips': ['Company', 'Payslips'],
  '/company/contacts': ['Company', 'Contacts'],
  '/company/billing': ['Company', 'Billing & Subscriptions'],
  '/company/invoices': ['Company', 'Invoices'],
  '/company/payments': ['Company', 'Payments'],
  '/company/payouts': ['Company', 'Payout Tracking'],
  '/company/reports': ['Company', 'Reports & Analytics'],
  '/company/users': ['Company', 'User Management'],
  '/company/settings': ['Company', 'Settings'],
  '/company/audit-logs': ['Company', 'Audit Logs'],
  '/company/notifications': ['Company', 'Notifications'],
  '/profile': ['Profile'],
  '/employee/dashboard': ['Employee Portal', 'Dashboard'],
  '/employee/attendance': ['Employee Portal', 'My Attendance'],
  '/employee/leaves': ['Employee Portal', 'My Leaves'],
  '/employee/payslips': ['Employee Portal', 'My Payslips'],
  '/employee/notices': ['Employee Portal', 'Notices'],
  '/employee/settings': ['Employee Portal', 'Settings'],
  '/hr/dashboard': ['HR Panel', 'Dashboard'],
  '/accountant/dashboard': ['Accountant Panel', 'Dashboard'],
  '/forgot-password': ['Forgot Password'],
  '/reset-password': ['Reset Password'],
};
