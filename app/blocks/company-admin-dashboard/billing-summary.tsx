import { Link } from 'react-router';
import { CreditCard } from 'lucide-react';
import classnames from 'classnames';
import style from './billing-summary.module.css';

export function BillingSummary({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Billing Summary</h2>
      <div className={style.planCard}>
        <CreditCard size={28} />
        <div>
          <div className={style.planName}>Professional Plan</div>
          <div className={style.planPrice}>₹9,999/month · Up to 100 employees</div>
        </div>
      </div>
      <div className={style.rows}>
        <div className={style.row}><span className={style.key}>Renewal Date</span><span className={style.val}>Jul 15, 2025</span></div>
        <div className={style.row}><span className={style.key}>Days Until Renewal</span><span className={style.val}>17 days</span></div>
        <div className={style.row}><span className={style.key}>Unpaid Invoices</span><span className={style.val} style={{ color: 'var(--color-danger)' }}>3 (₹14,999)</span></div>
        <div className={style.row}><span className={style.key}>Employees Used</span><span className={style.val}>142/200</span></div>
      </div>
      <Link to="/company/billing" className={style.link}>Manage Billing →</Link>
    </div>
  );
}
