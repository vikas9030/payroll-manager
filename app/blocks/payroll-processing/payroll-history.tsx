import classnames from 'classnames';
import style from './payroll-history.module.css';

const HISTORY = [
  { month: 'June 2025', employees: 142, gross: '₹24.6L', net: '₹22.8L', date: 'Jun 28, 2025', status: 'finalized' },
  { month: 'May 2025', employees: 140, gross: '₹23.9L', net: '₹22.1L', date: 'May 30, 2025', status: 'finalized' },
  { month: 'April 2025', employees: 138, gross: '₹23.5L', net: '₹21.8L', date: 'Apr 29, 2025', status: 'finalized' },
  { month: 'March 2025', employees: 135, gross: '₹22.8L', net: '₹21.1L', date: 'Mar 31, 2025', status: 'finalized' },
];

export function PayrollHistory({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.title}>Payroll History</div>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Month</th><th>Employees</th><th>Gross</th><th>Net</th><th>Processed On</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {HISTORY.map(h => (
              <tr key={h.month}>
                <td style={{ fontWeight: 600 }}>{h.month}</td>
                <td>{h.employees}</td>
                <td>{h.gross}</td>
                <td>{h.net}</td>
                <td>{h.date}</td>
                <td><span className={classnames(style.badge, style[h.status as keyof typeof style])}>{h.status}</span></td>
                <td><button className={style.btn}>View</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
