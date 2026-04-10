import { Link } from 'react-router';
import classnames from 'classnames';
import style from './accountant-invoice-summary.module.css';

const INVOICES = [
  { id: 'INV-2025-001', due: 'Due Jun 30, 2025', amount: '₹4,999', status: 'unpaid' },
  { id: 'INV-2025-002', due: 'Due Jul 15, 2025', amount: '₹7,999', status: 'unpaid' },
  { id: 'INV-2025-003', due: 'Paid Jun 10, 2025', amount: '₹4,999', status: 'paid' },
  { id: 'INV-2025-004', due: 'Paid May 15, 2025', amount: '₹4,999', status: 'paid' },
];

export function AccountantInvoiceSummary({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <h2 className={style.title}>Invoice Summary</h2>
        <Link to="/company/invoices" className={style.link}>View all</Link>
      </div>
      <div className={style.list}>
        {INVOICES.map(inv => (
          <div key={inv.id} className={style.item}>
            <div className={style.info}>
              <div className={style.invoiceId}>{inv.id}</div>
              <div className={style.due}>{inv.due}</div>
            </div>
            <span className={style.amount}>{inv.amount}</span>
            <span className={classnames(style.badge, inv.status === 'paid' ? style.paid : style.unpaid)}>
              {inv.status === 'paid' ? 'Paid' : 'Unpaid'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
