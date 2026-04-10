import { X } from 'lucide-react';
import classnames from 'classnames';
import style from './user-form.module.css';

export function UserForm({ className, onClose, user }: { className?: string; onClose: () => void; user?: any }) {
  return (
    <div className={style.overlay} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={classnames(style.modal, className)}>
        <div className={style.header}>
          <h2 className={style.title}>{user ? 'Edit User' : 'Invite User'}</h2>
          <button className={style.closeBtn} onClick={onClose}><X size={20} /></button>
        </div>
        <div className={style.grid2}>
          <div className={style.formGroup}><label className={style.label}>Full Name</label><input className={style.input} defaultValue={user?.name} placeholder="Full Name" /></div>
          <div className={style.formGroup}><label className={style.label}>Email</label><input type="email" className={style.input} defaultValue={user?.email} placeholder="user@company.com" /></div>
          <div className={style.formGroup}><label className={style.label}>Phone</label><input className={style.input} placeholder="+91 98765 43210" /></div>
          <div className={style.formGroup}><label className={style.label}>Role</label><select className={style.input} defaultValue={user?.role}><option>company_admin</option><option>hr_manager</option><option>payroll_officer</option><option>accountant</option><option>finance_manager</option><option>employee</option></select></div>
          <div className={style.formGroup}><label className={style.label}>Status</label><select className={style.input}><option>active</option><option>inactive</option></select></div>
        </div>
        <div className={style.actions}>
          <button className={classnames(style.btn, style.btnOutline)} onClick={onClose}>Cancel</button>
          <button className={classnames(style.btn, style.btnPrimary)}>{user ? 'Save' : 'Send Invite'}</button>
        </div>
      </div>
    </div>
  );
}
