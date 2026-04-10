import classnames from 'classnames';
import style from './leave-balance.module.css';

const LEAVES = [
  { label: 'Casual Leave', used: 4, total: 12 },
  { label: 'Sick Leave', used: 1, total: 10 },
  { label: 'Annual Leave', used: 1, total: 15 },
];

export function EmployeeLeaveBalance({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Leave Balance</h2>
      <div className={style.items}>
        {LEAVES.map(l => (
          <div key={l.label} className={style.item}>
            <span className={style.label}>{l.label}</span>
            <div className={style.bar}><div className={style.fill} style={{ width: `${(l.used/l.total)*100}%` }} /></div>
            <span className={style.count}>{l.total - l.used}/{l.total}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
