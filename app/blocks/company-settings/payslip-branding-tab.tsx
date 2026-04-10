import classnames from 'classnames';
import style from './payslip-branding-tab.module.css';

export function PayslipBrandingTab({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.formGroup}><label className={style.label}>Company Logo</label><input type="file" className={style.input} /></div>
      <div className={style.formGroup}><label className={style.label}>Primary Color</label><input type="color" className={style.input} defaultValue="#2563eb" /></div>
      <div className={style.formGroup}><label className={style.label}>Payslip Header Text</label><input className={style.input} defaultValue="SALARY PAYSLIP" /></div>
      <div className={style.formGroup}><label className={style.label}>Footer Text</label><textarea className={style.textarea} defaultValue="This is a computer-generated payslip and does not require a signature." /></div>
      <button className={style.btn}>Save Branding</button>
    </div>
  );
}
