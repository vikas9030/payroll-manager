import { X } from 'lucide-react';
import classnames from 'classnames';
import style from './contact-form.module.css';

export function ContactForm({ className, onClose, contact }: { className?: string; onClose: () => void; contact?: any }) {
  return (
    <div className={style.overlay} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={classnames(style.modal, className)}>
        <div className={style.header}>
          <h2 className={style.title}>{contact ? 'Edit Contact' : 'Add Contact'}</h2>
          <button className={style.closeBtn} onClick={onClose}><X size={20} /></button>
        </div>
        <div className={style.grid2}>
          <div className={style.formGroup}><label className={style.label}>Full Name</label><input className={style.input} defaultValue={contact?.name} placeholder="Full Name" /></div>
          <div className={style.formGroup}><label className={style.label}>Company</label><input className={style.input} defaultValue={contact?.company} placeholder="Company" /></div>
          <div className={style.formGroup}><label className={style.label}>Designation</label><input className={style.input} defaultValue={contact?.designation} placeholder="Designation" /></div>
          <div className={style.formGroup}><label className={style.label}>Department</label><input className={style.input} placeholder="Department" /></div>
          <div className={style.formGroup}><label className={style.label}>Email</label><input type="email" className={style.input} defaultValue={contact?.email} placeholder="email@company.com" /></div>
          <div className={style.formGroup}><label className={style.label}>Phone</label><input className={style.input} defaultValue={contact?.phone} placeholder="+91 98765 43210" /></div>
          <div className={style.formGroup}><label className={style.label}>WhatsApp</label><input className={style.input} placeholder="WhatsApp number" /></div>
          <div className={style.formGroup}><label className={style.label}>Contact Type</label><select className={style.input}><option>Primary</option><option>Billing</option><option>HR</option><option>Finance</option><option>Technical</option><option>Support</option><option>Decision Maker</option></select></div>
          <div className={classnames(style.formGroup, style.full)}><label className={style.label}>Notes</label><input className={style.input} placeholder="Notes about this contact" /></div>
        </div>
        <div className={style.actions}>
          <button className={classnames(style.btn, style.btnOutline)} onClick={onClose}>Cancel</button>
          <button className={classnames(style.btn, style.btnPrimary)}>{contact ? 'Save' : 'Create Contact'}</button>
        </div>
      </div>
    </div>
  );
}
