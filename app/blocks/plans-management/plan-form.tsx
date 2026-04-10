import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { X, Loader } from 'lucide-react';
import classnames from 'classnames';
import style from './plan-form.module.css';
import { upsertPlan } from '~/services/plan.service';
import type { DbPlan } from '~/services/plan.service';

type FormValues = {
  name: string;
  code: string;
  description: string;
  monthly_price: number;
  yearly_price: number;
  setup_fee: number;
  trial_days: number;
  employee_limit: number;
  status: 'active' | 'inactive';
};

export interface PlanFormProps {
  className?: string;
  onClose: () => void;
  onSaved?: () => void;
  plan?: DbPlan | null;
}

export function PlanForm({ className, onClose, onSaved, plan }: PlanFormProps) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    defaultValues: plan
      ? { name: plan.name, code: plan.code, description: plan.description, monthly_price: plan.monthly_price, yearly_price: plan.yearly_price, setup_fee: plan.setup_fee, trial_days: plan.trial_days, employee_limit: plan.employee_limit, status: plan.status }
      : { name: '', code: '', description: '', monthly_price: 4999, yearly_price: 49999, setup_fee: 0, trial_days: 14, employee_limit: 25, status: 'active' },
  });

  useEffect(() => {
    if (plan) reset({ name: plan.name, code: plan.code, description: plan.description, monthly_price: plan.monthly_price, yearly_price: plan.yearly_price, setup_fee: plan.setup_fee, trial_days: plan.trial_days, employee_limit: plan.employee_limit, status: plan.status });
  }, [plan, reset]);

  const onSubmit = async (data: FormValues) => {
    setSaving(true);
    setError('');
    try {
      await upsertPlan({
        ...data,
        monthly_price: Number(data.monthly_price),
        yearly_price: Number(data.yearly_price),
        setup_fee: Number(data.setup_fee),
        trial_days: Number(data.trial_days),
        employee_limit: Number(data.employee_limit),
        ...(plan ? { id: plan.id } : {}),
      });
      onSaved?.();
      onClose();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Save failed');
    } finally { setSaving(false); }
  };

  return (
    <div className={style.overlay} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={classnames(style.modal, className)}>
        <div className={style.header}>
          <h2 className={style.title}>{plan ? 'Edit Plan' : 'Create Plan'}</h2>
          <button className={style.closeBtn} onClick={onClose} type="button"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={style.grid2}>
            <div className={style.formGroup}>
              <label className={style.label}>Plan Name *</label>
              <input className={classnames(style.input, errors.name && style.inputError)} placeholder="Professional" {...register('name', { required: true })} />
            </div>
            <div className={style.formGroup}>
              <label className={style.label}>Plan Code *</label>
              <input className={classnames(style.input, errors.code && style.inputError)} placeholder="PRO" {...register('code', { required: true })} />
            </div>
            <div className={classnames(style.formGroup, style.full)}>
              <label className={style.label}>Description</label>
              <textarea className={style.textarea} placeholder="Plan description..." {...register('description')} />
            </div>
            <div className={style.sectionTitle}>Pricing</div>
            <div className={style.formGroup}>
              <label className={style.label}>Monthly Price (&#8377;)</label>
              <input type="number" className={style.input} {...register('monthly_price')} />
            </div>
            <div className={style.formGroup}>
              <label className={style.label}>Yearly Price (&#8377;)</label>
              <input type="number" className={style.input} {...register('yearly_price')} />
            </div>
            <div className={style.formGroup}>
              <label className={style.label}>Setup Fee (&#8377;)</label>
              <input type="number" className={style.input} {...register('setup_fee')} />
            </div>
            <div className={style.formGroup}>
              <label className={style.label}>Trial Days</label>
              <input type="number" className={style.input} {...register('trial_days')} />
            </div>
            <div className={style.sectionTitle}>Limits &amp; Status</div>
            <div className={style.formGroup}>
              <label className={style.label}>Employee Limit</label>
              <input type="number" className={style.input} {...register('employee_limit')} />
            </div>
            <div className={style.formGroup}>
              <label className={style.label}>Status</label>
              <select className={style.input} {...register('status')}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          {error && <div style={{ padding: 'var(--space-3)', background: 'var(--color-danger-light)', color: 'var(--color-danger)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-sm)', marginTop: 'var(--space-3)' }}>{error}</div>}
          <div className={style.actions}>
            <button type="button" className={classnames(style.btn, style.btnOutline)} onClick={onClose} disabled={saving}>Cancel</button>
            <button type="submit" className={classnames(style.btn, style.btnPrimary)} disabled={saving}>
              {saving ? <Loader size={14} /> : null}{saving ? 'Saving...' : plan ? 'Save Changes' : 'Create Plan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
