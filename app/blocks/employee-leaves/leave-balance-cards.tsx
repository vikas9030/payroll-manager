import classnames from 'classnames';
import style from './leave-balance-cards.module.css';

const BALANCES = [
  { type: 'Casual Leave', available: 8, used: 4, total: 12 },
  { type: 'Sick Leave', available: 9, used: 1, total: 10 },
  { type: 'Annual Leave', available: 14, used: 1, total: 15 },
  { type: 'Compensatory', available: 2, used: 0, total: 2 },
];

export function LeaveBalanceCards({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      {BALANCES.map(b => (
        <div key={b.type} className={style.card}>
          <div className={style.type}>{b.type}</div>
          <div className={style.available}>{b.available} days</div>
          <div className={style.used}>Used: {b.used} / {b.total}</div>
        </div>
      ))}
    </div>
  );
}
