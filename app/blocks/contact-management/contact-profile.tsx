import classnames from 'classnames';
import style from './contact-profile.module.css';

export function ContactProfile({ className, contact, onEdit, onClose }: { className?: string; contact?: any; onEdit?: () => void; onClose?: () => void }) {
  const c = contact || { name: 'Rajesh Gupta', company: 'TechCorp Solutions', designation: 'CFO', email: 'rajesh@techcorp.in', phone: '9876543220', type: 'Billing' };
  const initials = c.name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0,2);
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <div className={style.avatar}>{initials}</div>
        <div className={style.info}>
          <div className={style.name}>{c.name}</div>
          <div className={style.designation}>{c.designation} at {c.company}</div>
          <span className={style.type}>{c.type} Contact</span>
        </div>
        <div className={style.actions}>
          <button className={classnames(style.btn, style.btnPrimary)} onClick={onEdit}>Edit</button>
          {onClose && <button className={style.btn} onClick={onClose}>Close</button>}
        </div>
      </div>
      <div className={style.grid2}>
        <div><div className={style.fieldKey}>Email</div><div className={style.fieldVal}>{c.email}</div></div>
        <div><div className={style.fieldKey}>Phone</div><div className={style.fieldVal}>{c.phone}</div></div>
        <div><div className={style.fieldKey}>Company</div><div className={style.fieldVal}>{c.company}</div></div>
        <div><div className={style.fieldKey}>Designation</div><div className={style.fieldVal}>{c.designation}</div></div>
      </div>
    </div>
  );
}
