import classnames from 'classnames';
import style from './permissions-assignment.module.css';

const PERMISSIONS = [
  'manage_employees','manage_attendance','manage_leaves','run_payroll','approve_payroll',
  'view_reports','manage_contacts','manage_billing','manage_subscriptions','manage_payments',
  'manage_company_settings','manage_users','access_audit_logs',
];

export function PermissionsAssignment({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Permissions</h2>
      <div className={style.grid}>
        {PERMISSIONS.map(p => (
          <label key={p} className={style.perm}>
            <input type="checkbox" className={style.checkbox} defaultChecked={['manage_employees','manage_attendance','view_reports'].includes(p)} />
            {p.replace(/_/g,' ')}
          </label>
        ))}
      </div>
      <button className={style.btn}>Save Permissions</button>
    </div>
  );
}
