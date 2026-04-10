import classnames from 'classnames';
import style from './edit-profile-form.module.css';

export function EditProfileForm({ className, onCancel }: { className?: string; onCancel?: () => void }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Edit Profile</h2>
      <div className={style.grid2}>
        <div className={style.formGroup}><label className={style.label}>Full Name</label><input className={style.input} defaultValue="Arjun Sharma" /></div>
        <div className={style.formGroup}><label className={style.label}>Email</label><input type="email" className={style.input} defaultValue="arjun@techcorp.in" /></div>
        <div className={style.formGroup}><label className={style.label}>Phone</label><input className={style.input} defaultValue="+91 98765 43210" /></div>
      </div>
      <div className={style.actions}>
        <button className={classnames(style.btn, style.btnOutline)} onClick={onCancel}>Cancel</button>
        <button className={classnames(style.btn, style.btnPrimary)}>Save Changes</button>
      </div>
    </div>
  );
}
