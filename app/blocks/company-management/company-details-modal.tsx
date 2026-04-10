import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { X } from 'lucide-react';
import classnames from 'classnames';
import style from './company-details-modal.module.css';
import { upsertCompany } from '~/data/company-store';
import type { Company } from '~/data/company-store';
import { getActivePlans } from '~/data/plan-store';
import { useAuth } from '~/hooks/use-auth';

type FormValues = {
  name: string;
  legalName: string;
  email: string;
  phone: string;
  gst: string;
  pan: string;
  city: string;
  state: string;
  plan: string;
  status: Company['status'];
};

export interface CompanyDetailsModalProps {
  className?: string;
  onClose: () => void;
  onSaved?: () => void;
  /** Called after a NEW company is created with the generated admin credentials */
  onCreated?: (adminEmail: string, adminPassword: string, companyName: string) => void;
  company?: Company | null;
  /** 'view' = read-only, 'edit' = edit existing, 'create' = new */
  mode?: 'view' | 'edit' | 'create';
}

function generatePassword(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
  return Array.from({ length: 10 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

export function CompanyDetailsModal({
  className,
  onClose,
  onSaved,
  onCreated,
  company,
  mode = 'create',
}: CompanyDetailsModalProps) {
  const isView = mode === 'view';
  const activePlans = getActivePlans();
  const { createUser } = useAuth();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    defaultValues: company
      ? {
          name: company.name,
          legalName: company.legalName,
          email: company.email,
          phone: company.phone,
          gst: company.gst,
          pan: company.pan,
          city: company.city,
          state: company.state,
          plan: company.plan,
          status: company.status,
        }
      : {
          name: '', legalName: '', email: '', phone: '', gst: '', pan: '',
          city: '', state: '', plan: activePlans[0]?.name ?? 'Starter', status: 'active',
        },
  });

  useEffect(() => {
    if (company) {
      reset({
        name: company.name, legalName: company.legalName, email: company.email,
        phone: company.phone, gst: company.gst, pan: company.pan,
        city: company.city, state: company.state, plan: company.plan, status: company.status,
      });
    }
  }, [company, reset]);

  const onSubmit = (data: FormValues) => {
    const saved = upsertCompany({
      ...data,
      ...(company
        ? { id: company.id, employees: company.employees, monthlyRevenue: company.monthlyRevenue, since: company.since }
        : {}),
    } as any);

    if (mode === 'create') {
      const adminPassword = generatePassword();
      const adminEmail = data.email.toLowerCase();
      createUser(
        {
          id: saved.id,
          name: data.name + ' Admin',
          email: adminEmail,
          role: 'company_admin',
          company: data.name,
          avatar: null,
          assignedDepartmentIds: [],
        },
        adminPassword,
      );
      onCreated?.(adminEmail, adminPassword, data.name);
    }

    onSaved?.();
    onClose();
  };

  const title =
    mode === 'create' ? 'Create Company'
    : mode === 'edit' ? 'Edit Company'
    : company?.name ?? 'Company Details';

  return (
    <div className={style.overlay} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={classnames(style.modal, className)}>
        <div className={style.header}>
          <h2 className={style.title}>{title}</h2>
          <button className={style.closeBtn} onClick={onClose} type="button"><X size={20} /></button>
        </div>

        {isView ? (
          <div className={style.viewGrid}>
            <ViewRow label="Company Name" value={company?.name} />
            <ViewRow label="Legal Name" value={company?.legalName} />
            <ViewRow label="Email" value={company?.email} />
            <ViewRow label="Phone" value={company?.phone} />
            <ViewRow label="GST" value={company?.gst || '—'} />
            <ViewRow label="PAN" value={company?.pan || '—'} />
            <ViewRow label="City" value={company?.city} />
            <ViewRow label="State" value={company?.state} />
            <ViewRow label="Plan" value={company?.plan} />
            <ViewRow label="Status" value={company?.status} />
            <ViewRow label="Member Since" value={company?.since} />
            <ViewRow label="Employees" value={String(company?.employees ?? 0)} />
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className={style.grid2}>
              <div className={style.sectionTitle}>Company Information</div>
              <div className={style.formGroup}>
                <label className={style.label}>Company Name *</label>
                <input
                  className={classnames(style.input, errors.name && style.inputError)}
                  placeholder="TechCorp Solutions"
                  {...register('name', { required: true })}
                />
              </div>
              <div className={style.formGroup}>
                <label className={style.label}>Legal Name</label>
                <input className={style.input} placeholder="TechCorp Solutions Pvt Ltd" {...register('legalName')} />
              </div>
              <div className={style.formGroup}>
                <label className={style.label}>Admin Email *{mode === 'create' && <span className={style.emailHint}> — used as login</span>}</label>
                <input
                  type="email"
                  className={classnames(style.input, errors.email && style.inputError)}
                  placeholder="admin@company.com"
                  {...register('email', { required: true })}
                />
              </div>
              <div className={style.formGroup}>
                <label className={style.label}>Phone</label>
                <input className={style.input} placeholder="+91 98765 43210" {...register('phone')} />
              </div>
              <div className={style.formGroup}>
                <label className={style.label}>GST Number</label>
                <input className={style.input} placeholder="27AAAPL1234C1Z5" {...register('gst')} />
              </div>
              <div className={style.formGroup}>
                <label className={style.label}>PAN</label>
                <input className={style.input} placeholder="AAAPL1234C" {...register('pan')} />
              </div>
              <div className={style.formGroup}>
                <label className={style.label}>City</label>
                <input className={style.input} placeholder="Mumbai" {...register('city')} />
              </div>
              <div className={style.formGroup}>
                <label className={style.label}>State</label>
                <input className={style.input} placeholder="Maharashtra" {...register('state')} />
              </div>

              <div className={style.sectionTitle}>Subscription</div>
              <div className={style.formGroup}>
                <label className={style.label}>Plan</label>
                <select className={style.input} {...register('plan')}>
                  {activePlans.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                  {activePlans.length === 0 && <option value="Starter">Starter</option>}
                </select>
              </div>
              <div className={style.formGroup}>
                <label className={style.label}>Status</label>
                <select className={style.input} {...register('status')}>
                  <option value="active">Active</option>
                  <option value="trial">Trial</option>
                  <option value="inactive">Inactive</option>
                  <option value="suspended">Suspended</option>
                </select>
              </div>
            </div>

            {mode === 'create' && (
              <p className={style.createNote}>
                A Company Admin account will be auto-created using the email above.
                A temporary password will be shown after creation.
              </p>
            )}

            <div className={style.actions}>
              <button type="button" className={classnames(style.btn, style.btnOutline)} onClick={onClose}>Cancel</button>
              <button type="submit" className={classnames(style.btn, style.btnPrimary)}>
                {mode === 'create' ? 'Create Company' : 'Save Changes'}
              </button>
            </div>
          </form>
        )}

        {isView && (
          <div className={style.actions}>
            <button type="button" className={classnames(style.btn, style.btnOutline)} onClick={onClose}>Close</button>
          </div>
        )}
      </div>
    </div>
  );
}

function ViewRow({ label, value }: { label: string; value?: string }) {
  return (
    <div className={style.viewRow}>
      <span className={style.viewLabel}>{label}</span>
      <span className={style.viewValue}>{value ?? '—'}</span>
    </div>
  );
}
