import classnames from 'classnames';
import style from './payment-monitoring.module.css';

const PAYMENTS = [
  { company: 'TechCorp Solutions', id: 'pay_Abc123xyz', amount: '₹9,999', status: 'success', date: 'Jun 15' },
  { company: 'DevStream Labs', id: 'pay_Def456uvw', amount: '₹9,999', status: 'failed', date: 'Jun 14' },
  { company: 'BuildCo Infra', id: 'pay_Ghi789rst', amount: '₹24,999', status: 'success', date: 'Jun 10' },
  { company: 'QuickMart Foods', id: 'pay_Jkl012mno', amount: '₹4,999', status: 'pending', date: 'Jun 20' },
];

export function PaymentMonitoring({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Recent Payments</h2>
      <div className={style.list}>
        {PAYMENTS.map(p => (
          <div key={p.id} className={style.item}>
            <div>
              <div className={style.company}>{p.company}</div>
              <div className={style.id}>{p.id}</div>
            </div>
            <div className={style.amount}>{p.amount}</div>
            <span className={classnames(style.badge, style[p.status as keyof typeof style])}>{p.status}</span>
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{p.date}</span>
            {p.status === 'failed' && <button className={style.retryBtn}>Retry</button>}
          </div>
        ))}
      </div>
    </div>
  );
}
