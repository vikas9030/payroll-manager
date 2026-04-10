import classnames from 'classnames';
import style from './password-change.module.css';

export function EmployeePasswordChange({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Change Password</h2>
      <div className={style.form}>
        <div className={style.formGroup}><label className={style.label}>Current Password</label><input type="password" className={style.input} placeholder="Current password" /></div>
        <div className={style.formGroup}><label className={style.label}>New Password</label><input type="password" className={style.input} placeholder="New password" /></div>
        <div className={style.formGroup}><label className={style.label}>Confirm Password</label><input type="password" className={style.input} placeholder="Confirm password" /></div>
        <button className={style.btn}>Update Password</button>
      </div>
    </div>
  );
}
