import classnames from 'classnames';
import style from './leave-types.module.css';

const TYPES = [
  { name: 'Casual Leave', count: 12, label: 'days/year', type: 'paid' },
  { name: 'Sick Leave', count: 10, label: 'days/year', type: 'paid' },
  { name: 'Annual Leave', count: 15, label: 'days/year', type: 'paid' },
  { name: 'Maternity Leave', count: 180, label: 'days', type: 'paid' },
  { name: 'Paternity Leave', count: 15, label: 'days', type: 'paid' },
  { name: 'Unpaid Leave', count: 0, label: 'as needed', type: 'unpaid' },
  { name: 'Compensatory Off', count: 0, label: 'earned', type: 'paid' },
  { name: 'Loss of Pay', count: 0, label: 'deducted', type: 'unpaid' },
];

export function LeaveTypes({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Leave Types</h2>
      <div className={style.grid}>
        {TYPES.map(t => (
          <div key={t.name} className={style.card}>
            <div className={style.name}>{t.name}</div>
            <div className={style.count}>{t.count}</div>
            <div className={style.label}>{t.label}</div>
            <span className={classnames(style.type, style[t.type as keyof typeof style])}>{t.type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
