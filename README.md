# PayMaster — Multi-Tenant SaaS Payroll Platform

A production-ready, full-stack payroll management platform built with **React Router v7**, **TypeScript**, and **Supabase** (PostgreSQL + Auth + Edge Functions).

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript, CSS Modules |
| Routing | React Router v7 (framework mode) |
| Backend | Supabase (PostgreSQL, Auth, Edge Functions) |
| Forms | React Hook Form |
| Icons | Lucide React |
| UI Primitives | Radix UI |

---

## Architecture Overview

```
app/
├── lib/
│   └── supabase.ts              ← Supabase client (singleton)
├── services/
│   ├── auth.service.ts          ← Login, logout, session, password update
│   ├── company.service.ts       ← Company CRUD, branding, platform settings
│   ├── plan.service.ts          ← Subscription plan CRUD
│   ├── department.service.ts    ← Department CRUD
│   ├── user.service.ts          ← Company user CRUD
│   └── super-admin.service.ts   ← Edge function callers (create company, reset password)
├── hooks/
│   └── use-auth.tsx             ← Supabase Auth context provider
├── blocks/                      ← Feature UI components (thin, calls services)
├── routes/                      ← React Router pages
└── data/
    └── mock-data.ts             ← Nav items, role types (no user data)
```

**Architecture rules:**
- Routes/loaders → Services → Supabase client
- UI components never import Supabase directly
- All DB operations use typed service functions

---

## Database Schema

### Tables

| Table | Purpose | Company-Scoped |
|---|---|---|
| `platform_settings` | Super admin branding (app name, logo) | No (global) |
| `plans` | Subscription plans | No (global) |
| `companies` | Company records | — (IS company) |
| `company_users` | All users (all roles) | Yes |
| `departments` | Departments per company | Yes |
| `designations` | Job titles per company | Yes |
| `hr_department_assignments` | HR→Department mapping | Yes |
| `employees` | Employee records | Yes |
| `salary_structures` | Payroll templates | Yes |
| `attendance` | Daily attendance records | Yes |
| `leave_types` | Leave categories | Yes |
| `leave_requests` | Leave applications | Yes |
| `payroll_runs` | Monthly payroll runs | Yes |
| `payslips` | Generated payslips | Yes |
| `invoices` | Billing invoices | Yes |
| `payments` | Payment transactions | Yes |
| `notifications` | User notifications | Yes |
| `audit_logs` | Immutable audit trail | Yes |
| `company_notices` | Company announcements | Yes |
| `contacts` | CRM contacts | Yes |

### Row Level Security (RLS)

Every table has RLS enabled. The key helper functions:

```sql
-- Returns the company_id of the currently authenticated user
public.get_my_company_id() → uuid

-- Returns true if the current user is a super admin
public.is_super_admin() → boolean
```

**Policy pattern for company-scoped tables:**
```sql
CREATE POLICY "table_policy" ON public.some_table FOR ALL TO authenticated
  USING (company_id = public.get_my_company_id() OR public.is_super_admin())
  WITH CHECK (company_id = public.get_my_company_id() OR public.is_super_admin());
```

This ensures **zero data overlap between companies** — each company can only see and modify their own records.

---

## Edge Functions

Two Edge Functions are deployed to Supabase:

### `create-company`
- **Auth:** JWT required (super admin only)
- **What it does:**
  1. Verifies the caller is a super admin
  2. Creates a Supabase Auth user with the given email + password
  3. Calls `provision_company()` DB function to create the company record + admin `company_users` row atomically
  4. Returns company record + admin credentials
- **Rollback:** If DB provisioning fails, the auth user is deleted

### `reset-user-password`
- **Auth:** JWT required (super admin only)
- **What it does:**
  1. Verifies the caller is a super admin
  2. Finds the auth user by email
  3. Updates their password using Supabase Admin API

### `register-super-admin`
- **Auth:** Secret key required (one-time bootstrap)
- **What it does:** Creates the initial super admin auth user + `company_users` record
- **Not for production use** after initial setup

---

## User Roles

| Role | Portal | Capabilities |
|---|---|---|
| `super_admin` | `/super-admin/*` | Full platform access: manage companies, plans, platform branding, reset passwords |
| `company_admin` | `/company/*` | Full company access: HR, payroll, users, settings |
| `hr_manager` | `/hr/*` + `/company/*` | Employees, attendance, leave, departments |
| `accountant` | `/accountant/*` + `/company/*` | Payroll, payslips, salary structures, invoices |
| `employee` | `/employee/*` | Self-service: attendance, leaves, payslips, notices |
| `payroll_officer` | `/company/payroll` | Payroll processing |
| `finance_manager` | `/company/reports` | Reports & analytics |

---

## Authentication Flow

1. User visits `/login` → enters email + password
2. `signInWithPassword` hits Supabase Auth
3. On success, fetch `company_users` record (role + company context)
4. `AuthContext` stores the resolved `AuthUser` with role and `companyId`
5. Navigation redirects based on role (`ROLE_PATHS` in login-form)
6. All subsequent Supabase queries are automatically scoped by RLS to the user's company

---

## Super Admin Capabilities

### Platform Settings
- Edit the platform-wide app name and logo URL (shown on login page)
- Stored in `platform_settings` table (single-row, id=1)

### Company Management
- **Create company:** Fills form → Edge Function creates Auth user + DB company record atomically → Credentials shown once
- **Edit company:** Update any company fields (name, plan, status, etc.)
- **View company:** Read-only detail view
- **Branding:** Per-company UI colors, sidebar color, logo, app name (stored in `companies.branding` JSONB)
- **Reset password:** Updates the company admin's auth password via Edge Function
- **Suspend/Activate:** Toggle company status
- **Delete:** Hard delete (cascades to all company data)

### Plans Management
- Full CRUD on subscription plans stored in `plans` table
- Plans are global and shared across all companies

---

## Company Admin Capabilities

Once logged in, the company admin's context is fully scoped to their `company_id`:

- Create HR managers, accountants, employees (TODO: Supabase edge function for user creation within company)
- Manage departments, designations
- Run payroll, generate payslips
- Configure company settings including payslip branding
- View audit logs, invoices, payments

---

## Environment Variables

| Variable | Purpose |
|---|---|
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase publishable anon key |

> **Security:** The anon key is safe to expose client-side. Sensitive operations (user creation, password reset) go through Edge Functions that use the service role key on the server only.

---

## Super Admin Credentials

| Field | Value |
|---|---|
| Email | `super@paymaster.in` |
| Password | `SuperAdmin@2025` |

> **Important:** Change this password after first login in production.

---

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Type check
npm run typecheck

# Production build
npm run build
```

---

## Key Design Decisions

### Multi-Tenancy (Data Isolation)
RLS at the database level is the **primary isolation mechanism**. Every query from a logged-in user automatically filters to their `company_id`. This is enforced at the Postgres level — no amount of frontend manipulation can access another company's data.

### Service Role Key Security
The `SUPABASE_SERVICE_ROLE_KEY` (which bypasses RLS) is **never exposed to the client**. It only lives in Supabase Edge Function secrets and is used server-side only for admin operations.

### Atomic Company Provisioning
The `provision_company()` Postgres function creates both the company record and the admin `company_users` record in a single transaction. If either fails, both are rolled back. The Edge Function also rolls back the auth user if DB provisioning fails.

### Credentials Shown Once
When a company admin account is created, the password is shown in the UI once immediately after creation. It is **never stored in plaintext** anywhere — only the bcrypt hash goes into Supabase Auth.
