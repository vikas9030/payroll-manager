import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import classnames from 'classnames';
import style from './plan-selection-step.module.css';

export interface PlanSelectionStepProps {
  className?: string;
  onNext: () => void;
  onBack: () => void;
}

const PLANS = [
  { id: 'starter', name: 'Starter', price: '₹4,999', sub: '/month', employees: 'Up to 25 employees', features: ['Payroll Processing', 'Attendance Tracking', 'Payslip Generation', 'Email Support'], popular: false },
  { id: 'pro', name: 'Professional', price: '₹9,999', sub: '/month', employees: 'Up to 100 employees', features: ['Everything in Starter', 'Leave Management', 'Compliance Reports', 'API Access', 'Priority Support'], popular: true },
  { id: 'enterprise', name: 'Enterprise', price: '₹24,999', sub: '/month', employees: 'Unlimited employees', features: ['Everything in Pro', 'Custom Integrations', 'Dedicated Manager', 'SLA Guarantee', 'Audit Logs', 'White Labeling'], popular: false },
];

export function PlanSelectionStep({ className, onNext, onBack }: PlanSelectionStepProps) {
  const [selected, setSelected] = useState('pro');
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Choose Your Plan</h2>
      <div className={style.plans}>
        {PLANS.map(plan => (
          <div key={plan.id} className={classnames(style.plan, selected === plan.id && style.planSelected, plan.popular && style.planPopular)} onClick={() => setSelected(plan.id)}>
            {plan.popular && <div className={style.popularBadge}>Most Popular</div>}
            <div className={style.planName}>{plan.name}</div>
            <div className={style.planPrice}>{plan.price}<span className={style.planPriceSub}>{plan.sub}</span></div>
            <div className={style.planEmployees}>{plan.employees}</div>
            <ul className={style.featureList}>
              {plan.features.map(f => (
                <li key={f} className={style.featureItem}><CheckCircle2 size={14} color="var(--color-success)" />{f}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className={style.actions}>
        <button className={classnames(style.btn, style.btnOutline)} onClick={onBack}>← Back</button>
        <button className={classnames(style.btn, style.btnPrimary)} onClick={onNext}>Next: Confirm →</button>
      </div>
    </div>
  );
}
