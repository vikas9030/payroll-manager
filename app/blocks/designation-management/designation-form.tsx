import { X } from 'lucide-react';
import classnames from 'classnames';
import style from './designation-form.module.css';

export function DesignationForm({ className, onClose, designation }: { className?: string; onClose: () => void; designation?: any }) {
  return (
    <div className={style.overlay} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={classnames(style.modal, className)}>
        <div className={style.header}>
          <h2 className={style.title}>{designation ? 'Edit Designation' : 'Add Designation'}</h2>
          <button className={style.closeBtn} onClick={onClose}><X size={20} /></button>
        </div>
        <div className={style.formGroup}><label className={style.label}>Designation Name</label><input className={style.input} defaultValue={designation?.name} placeholder="Software Engineer" /></div>
        <div className={style.formGroup}><label className={style.label}>Description</label><input className={style.input} defaultValue={designation?.description} placeholder="Description" /></div>
        <div className={style.formGroup}><label className={style.label}>Status</label><select className={style.input}><option>active</option><option>inactive</option></select></div>
        <div className={style.actions}>
          <button className={classnames(style.btn, style.btnOutline)} onClick={onClose}>Cancel</button>
          <button className={classnames(style.btn, style.btnPrimary)}>{designation ? 'Save' : 'Create'}</button>
        </div>
      </div>
    </div>
  );
}
