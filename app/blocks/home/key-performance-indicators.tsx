import { Users, Clock, CalendarDays, DollarSign, CreditCard, TrendingUp, TrendingDown, AlertCircle, CheckCircle2 } from 'lucide-react';
import classnames from 'classnames';
import style from './key-performance-indicators.module.css';

export interface KeyPerformanceIndicatorsProps {
  className?: string;
}

const KPI_DATA = [
  {
    label: 'Total Employees',
    value: '142',
    sub: '8 on notice period',
    icon: Users,
    iconBg: 'var(--color-primary-light)',
    iconColor: 'var(--color-primary)',
    change: '+5',
    up: true,
  },
  {
    label: "Today's Attendance",
    value: '136',
    sub: '6 absent today',
    icon: Clock,
    iconBg: 'var(--color-success-light)',
    iconColor: 'var(--color-success)',
    change: '95.8%',
    up: true,
  },
  {
    label: 'Pending Leaves',
    value: '12',
    sub: 'Awaiting approval',
    icon: CalendarDays,
    iconBg: 'var(--color-warning-light)',
    iconColor: 'var(--color-warning)',
    change: '+3',
    up: false,
  },
  {
    label: 'Monthly Payroll',
    value: '₹24.6L',
    sub: 'June 2025 - Processed',
    icon: DollarSign,
    iconBg: 'var(--color-secondary-light)',
    iconColor: 'var(--color-secondary)',
    change: '+2.1%',
    up: true,
  },
  {
    label: 'Unpaid Invoices',
    value: '3',
    sub: '₹14,999 due',
    icon: CreditCard,
    iconBg: 'var(--color-danger-light)',
    iconColor: 'var(--color-danger)',
    change: 'Overdue',
    up: false,
  },
  {
    label: 'Active Subscription',
    value: 'Pro Plan',
    sub: 'Renews Jul 15, 2025',
    icon: CheckCircle2,
    iconBg: 'var(--color-success-light)',
    iconColor: 'var(--color-success)',
    change: 'Active',
    up: true,
  },
  {
    label: 'YTD Revenue',
    value: '₹1.47Cr',
    sub: 'Jan – Jun 2025',
    icon: TrendingUp,
    iconBg: 'var(--color-info-light)',
    iconColor: 'var(--color-info)',
    change: '+12%',
    up: true,
  },
  {
    label: 'Failed Payouts',
    value: '2',
    sub: 'Needs attention',
    icon: AlertCircle,
    iconBg: 'var(--color-danger-light)',
    iconColor: 'var(--color-danger)',
    change: '-1',
    up: true,
  },
];

export function KeyPerformanceIndicators({ className }: KeyPerformanceIndicatorsProps) {
  return (
    <section className={classnames(style.root, className)}>
      <div className={style.grid}>
        {KPI_DATA.map(kpi => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className={style.card}>
              <div className={style.cardHeader}>
                <div className={style.iconWrap} style={{ background: kpi.iconBg }}>
                  <Icon size={20} color={kpi.iconColor} />
                </div>
                <span className={classnames(style.change, kpi.up ? style.changeUp : style.changeDown)}>
                  {kpi.up ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                  {kpi.change}
                </span>
              </div>
              <div>
                <div className={style.value}>{kpi.value}</div>
                <div className={style.label}>{kpi.label}</div>
                <div className={style.sub}>{kpi.sub}</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
