import { Users, Clock, CalendarDays, UserCheck } from 'lucide-react';
import classnames from 'classnames';
import style from './hr-kpi-cards.module.css';

const KPIS = [
  { label: 'Total Employees', value: '142', sub: '8 on notice period', icon: Users, bg: 'var(--color-primary-light)', color: 'var(--color-primary)' },
  { label: "Today's Attendance", value: '136/142', sub: '95.8% present rate', icon: Clock, bg: 'var(--color-success-light)', color: 'var(--color-success)' },
  { label: 'Pending Leaves', value: '12', sub: 'Awaiting approval', icon: CalendarDays, bg: 'var(--color-warning-light)', color: 'var(--color-warning)' },
  { label: 'New Joiners', value: '5', sub: 'This month', icon: UserCheck, bg: 'var(--color-secondary-light)', color: 'var(--color-secondary)' },
];

export function HrKpiCards({ className }: { className?: string }) {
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
