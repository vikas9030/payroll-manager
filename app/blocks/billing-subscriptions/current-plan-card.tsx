import { CheckCircle2 } from 'lucide-react';
import classnames from 'classnames';
import style from './current-plan-card.module.css';

const FEATURES = ['Up to 100 employees','Payroll Processing','Leave Management','Compliance Reports','API Access','Priority Support'];

export function CurrentPlanCard({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.status}>Active</div>
      <div className={style.planName}>Professional Plan</div>
      <div className={style.price}>&#8377;9,999<span style={{ fontSize: 'var(--text-base)', opacity: 0.8 }}>/month</span></div>
      <ul className={style.features}>
        {FEATURES.map(f => <li key={f} className={style.feature}><CheckCircle2 size={14} /> {f}</li>)}
      </ul>
    </div>
  );
}
