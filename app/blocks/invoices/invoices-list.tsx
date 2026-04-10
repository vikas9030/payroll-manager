import classnames from 'classnames';
import style from './invoices-list.module.css';

const INVOICES = [
  { num: 'INV-2025-006', date: 'Jun 15', amount: '9,999', due: 'Jul 15', status: 'unpaid' },
  { num: 'INV-2025-005', date: 'May 15', amount: '9,999', due: 'Jun 15', status: 'paid' },
  { num: 'INV-2025-004', date: 'Apr 15', amount: '9,999', due: 'May 15', status: 'paid' },
  { num: 'INV-2025-003', date: 'Mar 15', amount: '9,999', due: 'Apr 15', status: 'overdue' },
];

export function InvoicesList({ className, onView }: { className?: string; onView?: (i: any) => void }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Invoice #</th><th>Date</th><th>Amount</th><th>Due Date</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {INVOICES.map(inv => (
              <tr key={inv.num}>
                <td style={{ fontFamily: 'var(--family-mono)', fontWeight: 600 }}>{inv.num}</td>
                <td>{inv.date}</td>
                <td style={{ fontWeight: 700 }}>&#8377;{inv.amount}</td>
                <td>{inv.due}</td>
                <td><span className={classnames(style.badge, style[inv.status as keyof typeof style])}>{inv.status}</span></td>
                <td><div className={style.actionsCell}>
                  <button className={style.btn} onClick={() => onView?.(inv)}>View</button>
                  <button className={style.btn}>PDF</button>
                  {inv.status !== 'paid' && <button className={style.btn}>Pay</button>}
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
