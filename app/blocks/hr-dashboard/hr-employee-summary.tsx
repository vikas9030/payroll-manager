import { Link } from 'react-router';
import classnames from 'classnames';
import style from './hr-employee-summary.module.css';

const STATS = [
  { label: 'Total Employees', val: '142' },
  { label: 'Active', val: '134' },
  { label: 'On Notice Period', val: '8' },
  { label: 'Departments', val: '12' },
  { label: 'Designations', val: '28' },
  { label: 'New This Month', val: '5' },
];

export function HrEmployeeSummary({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Employee Overview</h2>
      <div className={style.list}>
        {STATS.map(s => (
          <div key={s.label} className={style.row}>
            <span className={style.rowLabel}>{s.label}</span>
            <span className={style.rowVal}>{s.val}</span>
          </div>
        ))}
      </div>
      <Link to="/company/employees" className={style.link}>Manage Employees →</Link>
    </div>
  );
}
