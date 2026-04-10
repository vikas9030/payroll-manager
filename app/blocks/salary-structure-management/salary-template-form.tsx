import { X } from 'lucide-react';
import classnames from 'classnames';
import style from './salary-template-form.module.css';

export function SalaryTemplateForm({ className, onClose, template }: { className?: string; onClose: () => void; template?: any }) {
  return (
    <div className={style.overlay} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={classnames(style.modal, className)}>
        <div className={style.header}>
          <h2 className={style.title}>{template ? 'Edit Template' : 'Create Salary Template'}</h2>
          <button className={style.closeBtn} onClick={onClose}><X size={20} /></button>
        </div>
        <div className={style.formGroup}><label className={style.label}>Template Name</label><input className={style.input} defaultValue={template?.name} placeholder="Standard Template" /></div>
        <div className={style.sectionTitle}>Earnings Components</div>
        <div className={style.grid2}>
          <div className={style.formGroup}><label className={style.label}>Basic (% of CTC)</label><input type="number" className={style.input} defaultValue={40} /></div>
          <div className={style.formGroup}><label className={style.label}>HRA (% of CTC)</label><input type="number" className={style.input} defaultValue={20} /></div>
          <div className={style.formGroup}><label className={style.label}>Special Allowance (%)</label><input type="number" className={style.input} defaultValue={15} /></div>
          <div className={style.formGroup}><label className={style.label}>Medical Allowance (%)</label><input type="number" className={style.input} defaultValue={5} /></div>
        </div>
        <div className={style.sectionTitle}>Deduction Components</div>
        <div className={style.grid2}>
          <div className={style.formGroup}><label className={style.label}>PF Employee (% of Basic)</label><input type="number" className={style.input} defaultValue={12} /></div>
          <div className={style.formGroup}><label className={style.label}>PF Employer (%)</label><input type="number" className={style.input} defaultValue={12} /></div>
          <div className={style.formGroup}><label className={style.label}>ESI Employee (%)</label><input type="number" className={style.input} defaultValue={0.75} /></div>
          <div className={style.formGroup}><label className={style.label}>Professional Tax</label><input type="number" className={style.input} defaultValue={200} /></div>
        </div>
        <div className={style.actions}>
          <button className={classnames(style.btn, style.btnOutline)} onClick={onClose}>Cancel</button>
          <button className={classnames(style.btn, style.btnPrimary)}>{template ? 'Save' : 'Create Template'}</button>
        </div>
      </div>
    </div>
  );
}
