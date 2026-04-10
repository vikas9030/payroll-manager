import classnames from 'classnames';
import style from './password-change.module.css';

export function PasswordChange({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Change Password</h2>
      <div className={style.form}>
        <div className={style.formGroup}><label className={style.label}>Current Password</label><input type="password" className={style.input} placeholder="Current password" /></div>
        <div className={style.formGroup}><label className={style.label}>New Password</label><input type="password" className={style.input} placeholder="Min 8 characters" /></div>
        <div className={style.formGroup}><label className={style.label}>Confirm Password</label><input type="password" className={style.input} placeholder="Re-enter new password" /></div>
        <button className={style.btn}>Update Password</button>
      </div>
    </div>
  );
}
