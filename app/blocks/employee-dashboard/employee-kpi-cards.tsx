import { Clock, CalendarDays, FileText, DollarSign } from 'lucide-react';
import classnames from 'classnames';
import style from './employee-kpi-cards.module.css';

const KPIS = [
  { label: 'Attendance', value: '92%', sub: 'This month', icon: Clock, bg: 'var(--color-success-light)', color: 'var(--color-success)' },
  { label: 'Leave Balance', value: '8 days', sub: 'Casual leave', icon: CalendarDays, bg: 'var(--color-warning-light)', color: 'var(--color-warning)' },
  { label: 'Latest Payslip', value: '&#8377;47,168', sub: 'June 2025', icon: FileText, bg: 'var(--color-primary-light)', color: 'var(--color-primary)' },
  { label: 'Monthly CTC', value: '&#8377;55,000', sub: 'Gross salary', icon: DollarSign, bg: 'var(--color-secondary-light)', color: 'var(--color-secondary)' },
];

export function EmployeeKpiCards({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      {KPIS.map(k => {
        const Icon = k.icon;
        return (
          <div key={k.label} className={style.card}>
            <div className={style.icon} style={{ background: k.bg }}><Icon size={22} color={k.color} /></div>
            <div className={style.value} dangerouslySetInnerHTML={{ __html: k.value }} />
            <div className={style.label}>{k.label}</div>
            <div className={style.sub}>{k.sub}</div>
          </div>
        );
      })}
    </div>
  );
}
