import classnames from 'classnames';
import style from './leave-ledger.module.css';

const LEDGER = [
  { date: 'Jul 4', emp: 'Priya Nair', action: 'Casual Leave applied (3 days)', balance: '9 remaining' },
  { date: 'Jul 7', emp: 'Rahul Mehta', action: 'Sick Leave applied (1 day)', balance: '9 remaining' },
  { date: 'Jun 28', emp: 'Anjali Desai', action: 'Annual leave approved (5 days)', balance: '10 remaining' },
  { date: 'Jun 1', emp: 'All', action: 'Monthly leave allocation applied', balance: 'Per policy' },
];

export function LeaveLedger({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Leave Ledger</h2>
      <div className={style.list}>
        {LEDGER.map((l, i) => (
          <div key={i} className={style.item}>
            <span className={style.date}>{l.date}</span>
            <span className={style.emp}>{l.emp}</span>
            <span className={style.action}>{l.action}</span>
            <span className={style.balance}>{l.balance}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
