import classnames from 'classnames';
import style from './subscriptions-overview.module.css';

const SUBS = [
  { company: 'TechCorp Solutions', plan: 'Professional', renewal: 'Jul 15, 2025', status: 'active' },
  { company: 'BuildCo Infra', plan: 'Enterprise', renewal: 'Aug 1, 2025', status: 'active' },
  { company: 'DevStream Labs', plan: 'Professional', renewal: 'Jun 30, 2025', status: 'past_due' },
  { company: 'QuickMart Foods', plan: 'Starter', renewal: 'Trial ends Jul 5', status: 'trial' },
  { company: 'Sunrise Retail', plan: 'Starter', renewal: 'Jul 22, 2025', status: 'active' },
];

export function SubscriptionsOverview({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Subscriptions Overview</h2>
      <div className={style.list}>
        {SUBS.map(s => (
          <div key={s.company} className={style.item}>
            <div>
              <div className={style.company}>{s.company}</div>
              <div className={style.plan}>{s.plan}</div>
            </div>
            <div className={style.renewal}>{s.renewal}</div>
            <span className={classnames(style.badge, style[s.status as keyof typeof style])}>{s.status.replace('_', ' ')}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
