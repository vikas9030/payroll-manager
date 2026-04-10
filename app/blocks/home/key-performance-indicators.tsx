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
    iconGradient: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
    change: '+5',
    up: true,
  },
  {
    label: "Today's Attendance",
    value: '136',
    sub: '6 absent today',
    icon: Clock,
    iconGradient: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
    change: '95.8%',
    up: true,
  },
  {
    label: 'Pending Leaves',
    value: '12',
    sub: 'Awaiting approval',
    icon: CalendarDays,
    iconGradient: 'linear-gradient(135deg, #d97706 0%, #f59e0b 100%)',
    change: '+3',
    up: false,
  },
  {
    label: 'Monthly Payroll',
    value: '₹24.6L',
    sub: 'June 2025 · Processed',
    icon: DollarSign,
    iconGradient: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)',
    change: '+2.1%',
    up: true,
  },
  {
    label: 'Unpaid Invoices',
    value: '3',
    sub: '₹14,999 due',
    icon: CreditCard,
    iconGradient: 'linear-gradient(135deg, #dc2626 0%, #f87171 100%)',
    change: 'Overdue',
    up: false,
  },
  {
    label: 'Active Subscription',
    value: 'Pro Plan',
    sub: 'Renews Jul 15, 2025',
    icon: CheckCircle2,
    iconGradient: 'linear-gradient(135deg, #059669 0%, #34d399 100%)',
    change: 'Active',
    up: true,
  },
  {
    label: 'YTD Revenue',
    value: '₹1.47Cr',
    sub: 'Jan – Jun 2025',
    icon: TrendingUp,
    iconGradient: 'linear-gradient(135deg, #0284c7 0%, #38bdf8 100%)',
    change: '+12%',
    up: true,
  },
  {
    label: 'Failed Payouts',
    value: '2',
    sub: 'Needs attention',
    icon: AlertCircle,
    iconGradient: 'linear-gradient(135deg, #dc2626 0%, #fb923c 100%)',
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
                <div className={style.iconWrap} style={{ background: kpi.iconGradient, boxShadow: '0 4px 14px rgba(79,70,229,0.25)' }}>
                  <Icon size={20} color="white" strokeWidth={2.5} />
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
