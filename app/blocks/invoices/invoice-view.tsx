import { Download } from 'lucide-react';
import classnames from 'classnames';
import style from './invoice-view.module.css';

export function InvoiceView({ className, invoice, onClose }: { className?: string; invoice?: any; onClose?: () => void }) {
  const inv = invoice || { num: 'INV-2025-006', date: 'Jun 15', amount: '9,999', due: 'Jul 15', status: 'unpaid' };
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <div>
          <div className={style.companyName}>PayMaster Billing</div>
          <div className={style.companyAddr}>Mumbai, Maharashtra | support@paymaster.in</div>
        </div>
        <div>
          <div className={style.invoiceLabel}>INVOICE</div>
          <div className={style.invoiceNum}>{inv.num}</div>
        </div>
      </div>
      <div className={style.grid2}>
        <div className={style.section}>
          <div className={style.sectionTitle}>Billed To</div>
          <div>TechCorp Solutions Pvt Ltd</div>
          <div style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-xs)', marginTop: '4px' }}>Mumbai, Maharashtra<br />GST: 27AAAPL1234C1Z5</div>
        </div>
        <div className={style.section}>
          <div className={style.sectionTitle}>Invoice Details</div>
          <div>Date: {inv.date}, 2025</div>
          <div>Due: {inv.due}, 2025</div>
        </div>
      </div>
      <table className={style.table}>
        <thead><tr><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
        <tbody>
          <tr><td>Professional Plan - Monthly Subscription</td><td>1</td><td>&#8377;8,474</td><td>&#8377;8,474</td></tr>
          <tr><td>GST @ 18%</td><td>1</td><td>&#8377;1,525</td><td>&#8377;1,525</td></tr>
        </tbody>
      </table>
      <div className={style.totalSection}>
        <div className={style.totalRow}><span className={style.totalLabel}>Subtotal</span><span className={style.totalVal}>&#8377;8,474</span></div>
        <div className={style.totalRow}><span className={style.totalLabel}>GST (18%)</span><span className={style.totalVal}>&#8377;1,525</span></div>
        <div className={style.totalRow}><span className={classnames(style.totalLabel, style.grandTotal)}>Total</span><span className={classnames(style.totalVal, style.grandTotal)}>&#8377;{inv.amount}</span></div>
      </div>
      <div className={style.actions}>
        <span className={classnames(style.badge, style[inv.status as keyof typeof style])}>{inv.status.toUpperCase()}</span>
        <div className={style.actBtns}>
          {onClose && <button className={classnames(style.btn, style.btnOutline)} onClick={onClose}>Close</button>}
          <button className={classnames(style.btn, style.btnOutline)}><Download size={14} /> PDF</button>
          {inv.status !== 'paid' && <button className={classnames(style.btn, style.btnPrimary)}>Pay Now via Razorpay</button>}
        </div>
      </div>
    </div>
  );
}
