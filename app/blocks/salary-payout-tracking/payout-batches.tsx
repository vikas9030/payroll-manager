import classnames from 'classnames';
import style from './payout-batches.module.css';

const BATCHES = [
  { month: 'June 2025', employees: 142, total: '22.8L', date: 'Jun 30, 2025', status: 'completed' },
  { month: 'May 2025', employees: 140, total: '22.1L', date: 'May 31, 2025', status: 'completed' },
  { month: 'July 2025', employees: 142, total: '0', date: 'Pending', status: 'pending' },
];

export function PayoutBatches({ className, onSelect }: { className?: string; onSelect?: (b: any) => void }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.title}>Payout Batches</div>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Month</th><th>Employees</th><th>Total Amount</th><th>Payout Date</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {BATCHES.map(b => (
              <tr key={b.month}>
                <td style={{ fontWeight: 600 }}>{b.month}</td>
                <td>{b.employees}</td>
                <td>&#8377;{b.total}</td>
                <td>{b.date}</td>
                <td><span className={classnames(style.badge, style[b.status as keyof typeof style])}>{b.status}</span></td>
                <td><button className={style.btn} onClick={() => onSelect?.(b)}>View Details</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
