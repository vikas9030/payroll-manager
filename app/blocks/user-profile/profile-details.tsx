import classnames from 'classnames';
import style from './profile-details.module.css';

export function ProfileDetails({ className, onEdit }: { className?: string; onEdit?: () => void }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <h2 className={style.title}>Profile Information</h2>
        <button className={style.editBtn} onClick={onEdit}>Edit Profile</button>
      </div>
      <div className={style.grid2}>
        <div><div className={style.fieldKey}>Full Name</div><div className={style.fieldVal}>Arjun Sharma</div></div>
        <div><div className={style.fieldKey}>Email</div><div className={style.fieldVal}>arjun@techcorp.in</div></div>
        <div><div className={style.fieldKey}>Phone</div><div className={style.fieldVal}>+91 98765 43210</div></div>
        <div><div className={style.fieldKey}>Role</div><div className={style.fieldVal}>Company Admin</div></div>
        <div><div className={style.fieldKey}>Company</div><div className={style.fieldVal}>TechCorp Solutions Pvt Ltd</div></div>
        <div><div className={style.fieldKey}>Last Login</div><div className={style.fieldVal}>Jun 28, 2025 at 2:30 PM</div></div>
      </div>
    </div>
  );
}
