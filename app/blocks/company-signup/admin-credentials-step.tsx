import classnames from 'classnames';
import style from './admin-credentials-step.module.css';

export interface AdminCredentialsStepProps {
  className?: string;
  onNext: () => void;
  onBack: () => void;
}

export function AdminCredentialsStep({ className, onNext, onBack }: AdminCredentialsStepProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Admin Credentials</h2>
      <div className={style.grid2}>
        <div className={style.formGroup}><label className={style.label}>Full Name *</label><input className={style.input} placeholder="John Doe" /></div>
        <div className={style.formGroup}><label className={style.label}>Email *</label><input type="email" className={style.input} placeholder="admin@company.com" /></div>
        <div className={style.formGroup}><label className={style.label}>Phone *</label><input className={style.input} placeholder="+91 98765 43210" /></div>
        <div className={style.formGroup}><label className={style.label}>Password *</label><input type="password" className={style.input} placeholder="Min 8 characters" /></div>
        <div className={style.formGroup} style={{ gridColumn: '1/-1' }}>
          <label className={style.label}>Confirm Password *</label>
          <input type="password" className={style.input} placeholder="Re-enter password" />
        </div>
      </div>
      <div className={style.actions}>
        <button className={classnames(style.btn, style.btnOutline)} onClick={onBack}>← Back</button>
        <button className={classnames(style.btn, style.btnPrimary)} onClick={onNext}>Next: Select Plan →</button>
      </div>
    </div>
  );
}
