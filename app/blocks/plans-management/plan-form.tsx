import { X } from 'lucide-react';
import classnames from 'classnames';
import style from './plan-form.module.css';

export interface PlanFormProps {
  className?: string;
  onClose: () => void;
  plan?: any;
}

export function PlanForm({ className, onClose, plan }: PlanFormProps) {
  return (
    <div className={style.overlay} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={classnames(style.modal, className)}>
        <div className={style.header}>
          <h2 className={style.title}>{plan ? 'Edit Plan' : 'Create Plan'}</h2>
          <button className={style.closeBtn} onClick={onClose}><X size={20} /></button>
        </div>
        <div className={style.grid2}>
          <div className={style.formGroup}><label className={style.label}>Plan Name *</label><input className={style.input} defaultValue={plan?.name} placeholder="Professional" /></div>
          <div className={style.formGroup}><label className={style.label}>Plan Code *</label><input className={style.input} defaultValue={plan?.code} placeholder="PRO" /></div>
          <div className={style.formGroup + ' ' + style.full}><label className={style.label}>Description</label><textarea className={style.textarea} placeholder="Plan description..." /></div>
          <div className={style.sectionTitle}>Pricing</div>
          <div className={style.formGroup}><label className={style.label}>Monthly Price (₹)</label><input type="number" className={style.input} defaultValue={9999} /></div>
          <div className={style.formGroup}><label className={style.label}>Yearly Price (₹)</label><input type="number" className={style.input} defaultValue={99999} /></div>
          <div className={style.formGroup}><label className={style.label}>Setup Fee (₹)</label><input type="number" className={style.input} defaultValue={0} /></div>
          <div className={style.formGroup}><label className={style.label}>Trial Days</label><input type="number" className={style.input} defaultValue={14} /></div>
          <div className={style.sectionTitle}>Limits</div>
          <div className={style.formGroup}><label className={style.label}>Employee Limit</label><input type="number" className={style.input} defaultValue={100} /></div>
          <div className={style.formGroup}><label className={style.label}>Status</label><select className={style.input}><option>active</option><option>inactive</option></select></div>
        </div>
        <div className={style.actions}>
          <button className={classnames(style.btn, style.btnOutline)} onClick={onClose}>Cancel</button>
          <button className={classnames(style.btn, style.btnPrimary)}>{plan ? 'Save Changes' : 'Create Plan'}</button>
        </div>
      </div>
    </div>
  );
}
