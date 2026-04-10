import { X } from 'lucide-react';
import classnames from 'classnames';
import style from './apply-leave-form.module.css';

export function ApplyLeaveForm({ className, onClose }: { className?: string; onClose: () => void }) {
  return (
    <div className={style.overlay} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={classnames(style.modal, className)}>
        <div className={style.header}>
          <h2 className={style.title}>Apply for Leave</h2>
          <button className={style.closeBtn} onClick={onClose}><X size={20} /></button>
        </div>
        <div className={style.formGroup}><label className={style.label}>Leave Type</label><select className={style.input}><option>Casual Leave</option><option>Sick Leave</option><option>Annual Leave</option><option>Compensatory</option></select></div>
        <div className={style.formGroup}><label className={style.label}>From Date</label><input type="date" className={style.input} /></div>
        <div className={style.formGroup}><label className={style.label}>To Date</label><input type="date" className={style.input} /></div>
        <div className={style.formGroup}><label className={style.label}>Reason</label><textarea className={style.textarea} placeholder="Reason for leave..." /></div>
        <div className={style.actions}>
          <button className={classnames(style.btn, style.btnOutline)} onClick={onClose}>Cancel</button>
          <button className={classnames(style.btn, style.btnPrimary)}>Submit Request</button>
        </div>
      </div>
    </div>
  );
}
