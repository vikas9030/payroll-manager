import classnames from 'classnames';
import style from './payment-details.module.css';

export function PaymentDetails({ className, payment, onClose }: { className?: string; payment?: any; onClose?: () => void }) {
  const p = payment || { date: 'Jun 15, 2025', amount: '9,999', type: 'Invoice', orderId: 'order_Abc123xyz', payId: 'pay_Xyz789abc', status: 'success' };
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Payment Details</h2>
      <div className={style.grid2}>
        <div><div className={style.fieldKey}>Razorpay Order ID</div><div className={style.fieldVal}>{p.orderId}</div></div>
        <div><div className={style.fieldKey}>Payment ID</div><div className={style.fieldVal}>{p.payId || '-'}</div></div>
        <div><div className={style.fieldKey}>Amount</div><div className={style.fieldVal}>&#8377;{p.amount}</div></div>
        <div><div className={style.fieldKey}>Type</div><div className={style.fieldVal}>{p.type}</div></div>
        <div><div className={style.fieldKey}>Date</div><div className={style.fieldVal}>{p.date}</div></div>
        <div><div className={style.fieldKey}>Status</div><div className={style.fieldVal}>{p.status}</div></div>
        <div><div className={style.fieldKey}>Signature Verified</div><div className={style.fieldVal}>{p.status === 'success' ? 'Yes' : 'N/A'}</div></div>
        <div><div className={style.fieldKey}>Linked Invoice</div><div className={style.fieldVal}>INV-2025-006</div></div>
      </div>
      {onClose && <button className={style.closeBtn} onClick={onClose}>Close</button>}
    </div>
  );
}
