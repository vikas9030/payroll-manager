import { X } from 'lucide-react';
import classnames from 'classnames';
import style from './department-form.module.css';

export function DepartmentForm({ className, onClose, dept }: { className?: string; onClose: () => void; dept?: any }) {
  return (
    <div className={style.overlay} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={classnames(style.modal, className)}>
        <div className={style.header}>
          <h2 className={style.title}>{dept ? 'Edit Department' : 'Add Department'}</h2>
          <button className={style.closeBtn} onClick={onClose}><X size={20} /></button>
        </div>
        <div className={style.formGroup}><label className={style.label}>Department Name</label><input className={style.input} defaultValue={dept?.name} placeholder="Engineering" /></div>
        <div className={style.formGroup}><label className={style.label}>Description</label><input className={style.input} defaultValue={dept?.description} placeholder="Department description" /></div>
        <div className={style.formGroup}><label className={style.label}>Department Head</label><select className={style.input}><option>Arjun Sharma</option><option>Priya Nair</option><option>Deepa Pillai</option></select></div>
        <div className={style.formGroup}><label className={style.label}>Status</label><select className={style.input}><option>active</option><option>inactive</option></select></div>
        <div className={style.actions}>
          <button className={classnames(style.btn, style.btnOutline)} onClick={onClose}>Cancel</button>
          <button className={classnames(style.btn, style.btnPrimary)}>{dept ? 'Save' : 'Create'}</button>
        </div>
      </div>
    </div>
  );
}
