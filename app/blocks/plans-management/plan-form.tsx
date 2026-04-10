import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { X } from 'lucide-react';
import classnames from 'classnames';
import style from './plan-form.module.css';
import { upsertPlan } from '~/data/plan-store';
import type { Plan } from '~/data/plan-store';

type FormValues = {
  name: string;
  code: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  setupFee: number;
  trialDays: number;
  employeeLimit: number;
  status: 'active' | 'inactive';
};

export interface PlanFormProps {
  className?: string;
  onClose: () => void;
  onSaved?: () => void;
  plan?: Plan | null;
}

export function PlanForm({ className, onClose, onSaved, plan }: PlanFormProps) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    defaultValues: plan ? {
      name: plan.name,
      code: plan.code,
      description: plan.description,
      monthlyPrice: plan.monthlyPrice,
      yearlyPrice: plan.yearlyPrice,
      setupFee: plan.setupFee,
      trialDays: plan.trialDays,
      employeeLimit: plan.employeeLimit,
      status: plan.status,
    } : {
      name: '',
      code: '',
      description: '',
      monthlyPrice: 4999,
      yearlyPrice: 49999,
      setupFee: 0,
      trialDays: 14,
      employeeLimit: 25,
      status: 'active',
    },
  });

  useEffect(() => {
    if (plan) {
      reset({
        name: plan.name,
        code: plan.code,
        description: plan.description,
        monthlyPrice: plan.monthlyPrice,
        yearlyPrice: plan.yearlyPrice,
        setupFee: plan.setupFee,
        trialDays: plan.trialDays,
        employeeLimit: plan.employeeLimit,
        status: plan.status,
      });
    }
  }, [plan, reset]);

  const onSubmit = (data: FormValues) => {
    upsertPlan({
      ...data,
      monthlyPrice: Number(data.monthlyPrice),
      yearlyPrice: Number(data.yearlyPrice),
      setupFee: Number(data.setupFee),
      trialDays: Number(data.trialDays),
      employeeLimit: Number(data.employeeLimit),
      ...(plan ? { id: plan.id } : {}),
    });
    onSaved?.();
    onClose();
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
              <input
                className={classnames(style.input, errors.name && style.inputError)}
                placeholder="Professional"
                {...register('name', { required: true })}
              />
            </div>
            <div className={style.formGroup}>
              <label className={style.label}>Plan Code *</label>
              <input
                className={classnames(style.input, errors.code && style.inputError)}
                placeholder="PRO"
                {...register('code', { required: true })}
              />
            </div>
            <div className={classnames(style.formGroup, style.full)}>
              <label className={style.label}>Description</label>
              <textarea className={style.textarea} placeholder="Plan description..." {...register('description')} />
            </div>

            <div className={style.sectionTitle}>Pricing</div>
            <div className={style.formGroup}>
              <label className={style.label}>Monthly Price (&#8377;)</label>
              <input type="number" className={style.input} {...register('monthlyPrice')} />
            </div>
            <div className={style.formGroup}>
              <label className={style.label}>Yearly Price (&#8377;)</label>
              <input type="number" className={style.input} {...register('yearlyPrice')} />
            </div>
            <div className={style.formGroup}>
              <label className={style.label}>Setup Fee (&#8377;)</label>
              <input type="number" className={style.input} {...register('setupFee')} />
            </div>
            <div className={style.formGroup}>
              <label className={style.label}>Trial Days</label>
              <input type="number" className={style.input} {...register('trialDays')} />
            </div>

            <div className={style.sectionTitle}>Limits &amp; Status</div>
            <div className={style.formGroup}>
              <label className={style.label}>Employee Limit</label>
              <input type="number" className={style.input} {...register('employeeLimit')} />
            </div>
            <div className={style.formGroup}>
              <label className={style.label}>Status</label>
              <select className={style.input} {...register('status')}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div className={style.actions}>
            <button type="button" className={classnames(style.btn, style.btnOutline)} onClick={onClose}>Cancel</button>
            <button type="submit" className={classnames(style.btn, style.btnPrimary)}>
              {plan ? 'Save Changes' : 'Create Plan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
