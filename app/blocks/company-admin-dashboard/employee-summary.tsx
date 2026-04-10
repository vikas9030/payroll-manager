import { Link } from 'react-router';
import classnames from 'classnames';
import style from './employee-summary.module.css';

const DEPTS = [
  { name: 'Engineering', count: 58, pct: 41 },
  { name: 'Sales & Marketing', count: 32, pct: 23 },
  { name: 'HR & Admin', count: 18, pct: 13 },
  { name: 'Finance', count: 14, pct: 10 },
  { name: 'Operations', count: 20, pct: 14 },
];

export function EmployeeSummary({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Employees by Department</h2>
      <div className={style.items}>
        {DEPTS.map(d => (
          <div key={d.name} className={style.row}>
            <span className={style.dept}>{d.name}</span>
            <div className={style.bar}><div className={style.fill} style={{ width: `${d.pct}%` }} /></div>
            <span className={style.count}>{d.count}</span>
          </div>
        ))}
      </div>
      <Link to="/company/employees" className={style.link}>View all employees →</Link>
    </div>
  );
}
