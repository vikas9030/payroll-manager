import classnames from 'classnames';
import style from './leave-history.module.css';

const HISTORY = [
  { type: 'Casual Leave', dates: 'Jun 23, 2025 (1 day)', approver: 'Approved by Priya Nair' },
  { type: 'Annual Leave', dates: 'Jan 5 - Jan 9, 2025 (5 days)', approver: 'Approved by Priya Nair' },
  { type: 'Sick Leave', dates: 'Nov 12, 2024 (1 day)', approver: 'Auto-approved' },
];

export function EmployeeLeaveHistory({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Leave History</h2>
      <div className={style.list}>
        {HISTORY.map((h, i) => (
          <div key={i} className={style.item}>
            <span className={style.type}>{h.type}</span>
            <span className={style.dates}>{h.dates}</span>
            <span className={style.approver}>{h.approver}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
