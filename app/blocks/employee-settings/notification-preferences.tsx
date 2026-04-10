import classnames from 'classnames';
import style from './notification-preferences.module.css';

const PREFS = [
  { label: 'Payslip ready', enabled: true },
  { label: 'Leave approved/rejected', enabled: true },
  { label: 'Attendance alerts', enabled: false },
  { label: 'Company notices', enabled: true },
];

export function EmployeeNotificationPreferences({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Notification Preferences</h2>
      <div className={style.list}>
        {PREFS.map(p => (
          <div key={p.label} className={style.row}>
            <span className={style.label}>{p.label}</span>
            <input type="checkbox" defaultChecked={p.enabled} style={{ accentColor: 'var(--color-primary)', width: 16, height: 16, cursor: 'pointer' }} />
          </div>
        ))}
      </div>
      <button className={style.btn}>Save</button>
    </div>
  );
}
