import classnames from 'classnames';
import style from './payments-list.module.css';

const PAYMENTS = [
  { date: 'Jun 15, 2025', amount: '9,999', type: 'Invoice', orderId: 'order_Abc123xyz', payId: 'pay_Xyz789abc', status: 'success' },
  { date: 'May 15, 2025', amount: '9,999', type: 'Invoice', orderId: 'order_Def456uvw', payId: 'pay_Uvw456def', status: 'success' },
  { date: 'Apr 20, 2025', amount: '9,999', type: 'Subscription', orderId: 'order_Ghi789rst', payId: '-', status: 'failed' },
  { date: 'Apr 15, 2025', amount: '9,999', type: 'Invoice', orderId: 'order_Jkl012mno', payId: 'pay_Mno012jkl', status: 'success' },
];

export function PaymentsList({ className, onView }: { className?: string; onView?: (p: any) => void }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Date</th><th>Amount</th><th>Type</th><th>Order ID</th><th>Payment ID</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {PAYMENTS.map((p, i) => (
              <tr key={i}>
                <td>{p.date}</td>
                <td style={{ fontWeight: 700 }}>&#8377;{p.amount}</td>
                <td>{p.type}</td>
                <td className={style.mono}>{p.orderId}</td>
                <td className={style.mono}>{p.payId}</td>
                <td><span className={classnames(style.badge, style[p.status as keyof typeof style])}>{p.status}</span></td>
                <td><button className={style.btn} onClick={() => onView?.(p)}>View</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
