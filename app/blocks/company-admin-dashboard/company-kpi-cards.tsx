import { Users, Clock, CalendarDays, DollarSign, CreditCard, Bell } from 'lucide-react';
import classnames from 'classnames';
import style from './company-kpi-cards.module.css';

const KPIS = [
  { label: 'Total Employees', value: '142', sub: '8 on notice', icon: Users, bg: 'var(--color-primary-light)', color: 'var(--color-primary)' },
  { label: "Today's Attendance", value: '136/142', sub: '95.8% present', icon: Clock, bg: 'var(--color-success-light)', color: 'var(--color-success)' },
  { label: 'Pending Leaves', value: '12', sub: 'Awaiting approval', icon: CalendarDays, bg: 'var(--color-warning-light)', color: 'var(--color-warning)' },
  { label: 'June Payroll', value: '₹24.6L', sub: 'Processed & approved', icon: DollarSign, bg: 'var(--color-secondary-light)', color: 'var(--color-secondary)' },
  { label: 'Unpaid Invoices', value: '3', sub: '₹14,999 due', icon: CreditCard, bg: 'var(--color-danger-light)', color: 'var(--color-danger)' },
  { label: 'Subscription', value: 'Pro Plan', sub: 'Renews Jul 15, 2025', icon: Bell, bg: 'var(--color-info-light)', color: 'var(--color-info)' },
];

export function CompanyKpiCards({ className }: { className?: string }) {
  return (
    <section className={classnames(style.root, className)}>
      <div className={style.grid}>
        {KPIS.map(k => {
          const Icon = k.icon;
          return (
            <div key={k.label} className={style.card}>
              <div className={style.icon} style={{ background: k.bg }}><Icon size={22} color={k.color} /></div>
              <div className={style.info}>
                <div className={style.value}>{k.value}</div>
                <div className={style.label}>{k.label}</div>
                <div className={style.sub}>{k.sub}</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
