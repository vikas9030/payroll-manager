import classnames from 'classnames';
import style from './failed-payments.module.css';

const FAILED = [
  { amt: '9,999', orderId: 'order_Ghi789rst', reason: 'Card declined - Insufficient funds', date: 'Apr 20' },
  { amt: '9,999', orderId: 'order_Xyz456pqr', reason: 'Payment gateway timeout', date: 'Mar 18' },
];

export function FailedPayments({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Failed Payments</h2>
      <div className={style.list}>
        {FAILED.map((f, i) => (
          <div key={i} className={style.item}>
            <div className={style.info}>
              <div className={style.amt}>&#8377;{f.amt} &middot; {f.date}</div>
              <div style={{ fontSize: 'var(--text-xs)', fontFamily: 'var(--family-mono)' }}>{f.orderId}</div>
              <div className={style.reason}>{f.reason}</div>
            </div>
            <button className={style.retryBtn}>Retry Payment</button>
          </div>
        ))}
      </div>
    </div>
  );
}
