import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { X, Loader } from 'lucide-react';
import classnames from 'classnames';
import style from './company-details-modal.module.css';
import { updateCompany } from '~/services/company.service';
import { createCompanyWithAdmin } from '~/services/super-admin.service';
import type { DbCompany } from '~/services/company.service';
import { getActivePlans } from '~/services/plan.service';
import type { DbPlan } from '~/services/plan.service';

type FormValues = {
  name: string;
  legalName: string;
  email: string;
  phone: string;
  gst: string;
  pan: string;
  city: string;
  state: string;
  planName: string;
  status: DbCompany['status'];
  adminName: string;
  adminPassword: string;
};

export interface CompanyDetailsModalProps {
  className?: string;
  onClose: () => void;
  onSaved?: () => void;
  onCreated?: (adminEmail: string, adminPassword: string, companyName: string) => void;
  company?: DbCompany | null;
  mode?: 'view' | 'edit' | 'create';
}

function generatePassword(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789@#$!';
  return Array.from({ length: 12 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

export function CompanyDetailsModal({
  className, onClose, onSaved, onCreated, company, mode = 'create',
}: CompanyDetailsModalProps) {
  const isView = mode === 'view';
  const [plans, setPlans] = useState<DbPlan[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getActivePlans().then(setPlans).catch(() => {});
  }, []);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    defaultValues: company
      ? { name: company.name, legalName: company.legal_name, email: company.email, phone: company.phone, gst: company.gst, pan: company.pan, city: company.city, state: company.state, planName: company.plan_name, status: company.status, adminName: '', adminPassword: '' }
      : { name: '', legalName: '', email: '', phone: '', gst: '', pan: '', city: '', state: '', planName: 'Starter', status: 'active', adminName: '', adminPassword: generatePassword() },
  });

  useEffect(() => {
    if (company) {
      reset({ name: company.name, legalName: company.legal_name, email: company.email, phone: company.phone, gst: company.gst, pan: company.pan, city: company.city, state: company.state, planName: company.plan_name, status: company.status, adminName: '', adminPassword: '' });
    }
  }, [company, reset]);

  const onSubmit = async (data: FormValues) => {
    setSaving(true);
    setError('');
    try {
      if (mode === 'create') {
        const result = await createCompanyWithAdmin({
          companyName: data.name,
          legalName: data.legalName,
          email: data.email,
          phone: data.phone,
          gst: data.gst,
          pan: data.pan,
          city: data.city,
          state: data.state,
          planName: data.planName,
          status: data.status,
          adminName: data.adminName || data.name + ' Admin',
          adminPassword: data.adminPassword,
        });
        onCreated?.(result.adminEmail, result.adminPassword, data.name);
      } else if (mode === 'edit' && company) {
        await updateCompany(company.id, {
          name: data.name, legal_name: data.legalName, email: data.email,
          phone: data.phone, gst: data.gst, pan: data.pan,
          city: data.city, state: data.state, plan_name: data.planName, status: data.status,
        });
      }
      onSaved?.();
      onClose();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'An error occurred');
    } finally {
      setSaving(false);
    }
  };

  const title = mode === 'create' ? 'Create Company' : mode === 'edit' ? 'Edit Company' : company?.name ?? 'Company Details';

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
            <ViewRow label="Legal Name" value={company?.legal_name} />
            <ViewRow label="Email" value={company?.email} />
            <ViewRow label="Phone" value={company?.phone} />
            <ViewRow label="GST" value={company?.gst || '—'} />
            <ViewRow label="PAN" value={company?.pan || '—'} />
            <ViewRow label="City" value={company?.city} />
            <ViewRow label="State" value={company?.state} />
            <ViewRow label="Plan" value={company?.plan_name} />
            <ViewRow label="Status" value={company?.status} />
            <ViewRow label="Member Since" value={company?.since} />
            <ViewRow label="Employees" value={String(company?.employee_count ?? 0)} />
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className={style.grid2}>
              <div className={style.sectionTitle}>Company Information</div>
              <div className={style.formGroup}>
                <label className={style.label}>Company Name *</label>
                <input className={classnames(style.input, errors.name && style.inputError)} placeholder="TechCorp Solutions" {...register('name', { required: true })} />
              </div>
              <div className={style.formGroup}>
                <label className={style.label}>Legal Name</label>
                <input className={style.input} placeholder="TechCorp Solutions Pvt Ltd" {...register('legalName')} />
              </div>
              <div className={style.formGroup}>
                <label className={style.label}>Admin Email * <span className={style.emailHint}>{mode === 'create' ? '— used as login' : ''}</span></label>
                <input type="email" className={classnames(style.input, errors.email && style.inputError)} placeholder="admin@company.com" {...register('email', { required: true })} />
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

              {mode === 'create' && (
                <>
                  <div className={style.sectionTitle}>Admin Account</div>
                  <div className={style.formGroup}>
                    <label className={style.label}>Admin Name *</label>
                    <input className={style.input} placeholder="Company Admin" {...register('adminName')} />
                  </div>
                  <div className={style.formGroup}>
                    <label className={style.label}>Admin Password * <span className={style.emailHint}>— shown once after creation</span></label>
                    <input className={classnames(style.input, errors.adminPassword && style.inputError)} placeholder="Temporary password" {...register('adminPassword', { required: mode === 'create', minLength: 8 })} />
                    {errors.adminPassword && <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-danger)' }}>Minimum 8 characters required</span>}
                  </div>
                </>
              )}

              <div className={style.sectionTitle}>Subscription</div>
              <div className={style.formGroup}>
                <label className={style.label}>Plan</label>
                <select className={style.input} {...register('planName')}>
                  {plans.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                  {plans.length === 0 && <option value="Starter">Starter</option>}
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
                A Company Admin auth account will be created with the email and password above. The password is shown once — share it securely.
              </p>
            )}

            {error && <div style={{ padding: 'var(--space-3)', background: 'var(--color-danger-light)', color: 'var(--color-danger)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-sm)', marginTop: 'var(--space-3)' }}>{error}</div>}

            <div className={style.actions}>
              <button type="button" className={classnames(style.btn, style.btnOutline)} onClick={onClose} disabled={saving}>Cancel</button>
              <button type="submit" className={classnames(style.btn, style.btnPrimary)} disabled={saving}>
                {saving ? <Loader size={14} /> : null}
                {saving ? 'Saving...' : mode === 'create' ? 'Create Company' : 'Save Changes'}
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
