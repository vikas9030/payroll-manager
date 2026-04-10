import classnames from 'classnames';
import style from './bank-details-tab.module.css';

export function BankDetailsTab({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.formGroup}><label className={style.label}>Bank Name</label><input className={style.input} defaultValue="State Bank of India" /></div>
      <div className={style.formGroup}><label className={style.label}>Account Number</label><input className={style.input} defaultValue="XXXXXXXXXX" /></div>
      <div className={style.formGroup}><label className={style.label}>IFSC Code</label><input className={style.input} defaultValue="SBIN0001234" /></div>
      <div className={style.formGroup}><label className={style.label}>Account Type</label><select className={style.input}><option>Current</option><option>Savings</option></select></div>
      <div className={style.formGroup}><label className={style.label}>Account Holder Name</label><input className={style.input} defaultValue="TechCorp Solutions Pvt Ltd" /></div>
      <button className={style.btn}>Save Bank Details</button>
    </div>
  );
}
