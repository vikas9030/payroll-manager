import classnames from 'classnames';
import style from './company-details-step.module.css';

export interface CompanyDetailsStepProps {
  className?: string;
  onNext: () => void;
}

export function CompanyDetailsStep({ className, onNext }: CompanyDetailsStepProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Company Details</h2>
      <div className={style.grid2}>
        <div className={style.formGroup}><label className={style.label}>Company Name *</label><input className={style.input} placeholder="TechCorp Solutions" /></div>
        <div className={style.formGroup}><label className={style.label}>Legal Name</label><input className={style.input} placeholder="TechCorp Solutions Pvt Ltd" /></div>
        <div className={style.formGroup}><label className={style.label}>Company Email *</label><input type="email" className={style.input} placeholder="info@techcorp.in" /></div>
        <div className={style.formGroup}><label className={style.label}>Phone *</label><input className={style.input} placeholder="+91 98765 43210" /></div>
        <div className={style.formGroup}><label className={style.label}>Website</label><input className={style.input} placeholder="https://techcorp.in" /></div>
        <div className={style.formGroup}><label className={style.label}>GST Number</label><input className={style.input} placeholder="27AAAPL1234C1Z5" /></div>
        <div className={style.formGroup}><label className={style.label}>PAN</label><input className={style.input} placeholder="AAAPL1234C" /></div>
        <div className={style.formGroup}><label className={style.label}>TAN</label><input className={style.input} placeholder="MUMT12345F" /></div>
        <div className={style.formGroup}><label className={style.label}>City</label><input className={style.input} placeholder="Mumbai" /></div>
        <div className={style.formGroup}><label className={style.label}>State</label><input className={style.input} placeholder="Maharashtra" /></div>
        <div className={style.formGroup}><label className={style.label}>Pincode</label><input className={style.input} placeholder="400001" /></div>
        <div className={style.formGroup}><label className={style.label}>Country</label><input className={style.input} defaultValue="India" /></div>
      </div>
      <div className={style.actions}>
        <button className={classnames(style.btn, style.btnPrimary)} onClick={onNext}>Next: Admin Setup →</button>
      </div>
    </div>
  );
}
