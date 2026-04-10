import { Link } from 'react-router';
import classnames from 'classnames';
import style from './accountant-payout-summary.module.css';

const PAYOUTS = [
  { name: 'Priya Nair', bank: 'HDFC Bank ••••4312', amount: '₹72,500', status: 'pending' },
  { name: 'Rahul Mehta', bank: 'SBI ••••8891', amount: '₹68,000', status: 'paid' },
  { name: 'Anjali Desai', bank: 'ICICI ••••2201', amount: '₹85,000', status: 'pending' },
  { name: 'Suresh Kumar', bank: 'Axis ••••5543', amount: '₹54,000', status: 'paid' },
];

export function AccountantPayoutSummary({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <h2 className={style.title}>Recent Payouts</h2>
        <Link to="/company/payouts" className={style.link}>View all</Link>
      </div>
      <div className={style.list}>
        {PAYOUTS.map(p => (
          <div key={p.name} className={style.item}>
            <div className={style.info}>
              <div className={style.name}>{p.name}</div>
              <div className={style.bank}>{p.bank}</div>
            </div>
            <span className={style.amount}>{p.amount}</span>
            <span className={classnames(style.badge, p.status === 'paid' ? style.paid : style.pending)}>
              {p.status === 'paid' ? 'Paid' : 'Pending'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
