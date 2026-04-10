import classnames from 'classnames';
import style from './invoice-monitoring.module.css';

const INVOICES = [
  { num: 'INV-2025-006', company: 'TechCorp Solutions', amount: '₹9,999', due: 'Jul 15', status: 'unpaid' },
  { num: 'INV-2025-005', company: 'BuildCo Infra', amount: '₹24,999', due: 'Jul 1', status: 'paid' },
  { num: 'INV-2025-004', company: 'DevStream Labs', amount: '₹9,999', due: 'Jun 30', status: 'overdue' },
  { num: 'INV-2025-003', company: 'Sunrise Retail', amount: '₹4,999', due: 'Jul 22', status: 'unpaid' },
];

export function InvoiceMonitoring({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Invoice Monitoring</h2>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Invoice #</th><th>Company</th><th>Amount</th><th>Due Date</th><th>Status</th></tr></thead>
          <tbody>
            {INVOICES.map(inv => (
              <tr key={inv.num}>
                <td style={{ fontFamily: 'var(--family-mono)', fontSize: 'var(--text-xs)' }}>{inv.num}</td>
                <td>{inv.company}</td>
                <td style={{ fontWeight: 600 }}>{inv.amount}</td>
                <td>{inv.due}</td>
                <td><span className={classnames(style.badge, style[inv.status as keyof typeof style])}>{inv.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
