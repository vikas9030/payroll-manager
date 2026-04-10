import { X } from 'lucide-react';
import classnames from 'classnames';
import style from './company-details-modal.module.css';

export interface CompanyDetailsModalProps {
  className?: string;
  onClose: () => void;
}

export function CompanyDetailsModal({ className, onClose }: CompanyDetailsModalProps) {
  return (
    <div className={style.overlay} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={classnames(style.modal, className)}>
        <div className={style.header}>
          <h2 className={style.title}>Create Company</h2>
          <button className={style.closeBtn} onClick={onClose}><X size={20} /></button>
        </div>
        <div className={style.grid2}>
          <div className={style.sectionTitle}>Company Information</div>
          <div className={style.formGroup}><label className={style.label}>Company Name *</label><input className={style.input} placeholder="TechCorp Solutions" /></div>
          <div className={style.formGroup}><label className={style.label}>Legal Name</label><input className={style.input} placeholder="TechCorp Solutions Pvt Ltd" /></div>
          <div className={style.formGroup}><label className={style.label}>Email *</label><input type="email" className={style.input} placeholder="info@company.com" /></div>
          <div className={style.formGroup}><label className={style.label}>Phone</label><input className={style.input} placeholder="+91 98765 43210" /></div>
          <div className={style.formGroup}><label className={style.label}>GST Number</label><input className={style.input} placeholder="27AAAPL1234C1Z5" /></div>
          <div className={style.formGroup}><label className={style.label}>PAN</label><input className={style.input} placeholder="AAAPL1234C" /></div>
          <div className={style.formGroup}><label className={style.label}>City</label><input className={style.input} placeholder="Mumbai" /></div>
          <div className={style.formGroup}><label className={style.label}>State</label><input className={style.input} placeholder="Maharashtra" /></div>
          <div className={style.sectionTitle}>Subscription</div>
          <div className={style.formGroup}><label className={style.label}>Plan</label><select className={style.input}><option>Starter</option><option>Professional</option><option>Enterprise</option></select></div>
          <div className={style.formGroup}><label className={style.label}>Status</label><select className={style.input}><option>Active</option><option>Trial</option><option>Inactive</option></select></div>
        </div>
        <div className={style.actions}>
          <button className={classnames(style.btn, style.btnOutline)} onClick={onClose}>Cancel</button>
          <button className={classnames(style.btn, style.btnPrimary)}>Create Company</button>
        </div>
      </div>
    </div>
  );
}
