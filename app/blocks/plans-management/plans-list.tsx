import classnames from 'classnames';
import style from './plans-list.module.css';

const PLANS = [
  { name: 'Starter', code: 'STARTER', monthly: '₹4,999', yearly: '₹49,999', limit: 25, features: 6, status: 'active' },
  { name: 'Professional', code: 'PRO', monthly: '₹9,999', yearly: '₹99,999', limit: 100, features: 11, status: 'active' },
  { name: 'Enterprise', code: 'ENTERPRISE', monthly: '₹24,999', yearly: '₹2,49,999', limit: 9999, features: 16, status: 'active' },
  { name: 'Legacy Basic', code: 'BASIC_LEGACY', monthly: '₹2,999', yearly: '₹29,999', limit: 15, features: 4, status: 'inactive' },
];

export function PlansList({ className, onEdit }: { className?: string; onEdit?: (plan: any) => void }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Plan Name</th><th>Code</th><th>Monthly</th><th>Yearly</th><th>Employee Limit</th><th>Features</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {PLANS.map(p => (
              <tr key={p.code}>
                <td style={{ fontWeight: 600 }}>{p.name}</td>
                <td style={{ fontFamily: 'var(--family-mono)', fontSize: 'var(--text-xs)' }}>{p.code}</td>
                <td>{p.monthly}</td>
                <td>{p.yearly}</td>
                <td>{p.limit === 9999 ? 'Unlimited' : p.limit}</td>
                <td>{p.features} features</td>
                <td><span className={classnames(style.badge, style[p.status as keyof typeof style])}>{p.status}</span></td>
                <td><div className={style.actionsCell}>
                  <button className={style.actionBtn} onClick={() => onEdit?.(p)}>Edit</button>
                  <button className={style.actionBtn}>{p.status === 'active' ? 'Disable' : 'Enable'}</button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
