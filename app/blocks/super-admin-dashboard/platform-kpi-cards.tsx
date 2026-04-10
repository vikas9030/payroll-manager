import { Building2, Users, DollarSign, AlertTriangle, CreditCard, Receipt, TrendingUp } from 'lucide-react';
import classnames from 'classnames';
import style from './platform-kpi-cards.module.css';

const KPIS = [
  { label: 'Total Companies', value: '48', icon: Building2, bg: 'var(--color-primary-light)', color: 'var(--color-primary)', change: '+3 this month', up: true },
  { label: 'Active Subscriptions', value: '42', icon: CreditCard, bg: 'var(--color-success-light)', color: 'var(--color-success)', change: '87.5% active', up: true },
  { label: 'Monthly Revenue', value: '₹18.4L', icon: DollarSign, bg: 'var(--color-secondary-light)', color: 'var(--color-secondary)', change: '+12% MoM', up: true },
  { label: 'Active Users', value: '1,247', icon: Users, bg: 'var(--color-info-light)', color: 'var(--color-info)', change: '+89 this month', up: true },
  { label: 'Failed Payments', value: '7', icon: AlertTriangle, bg: 'var(--color-danger-light)', color: 'var(--color-danger)', change: '3 need retry', up: false },
  { label: 'Overdue Invoices', value: '12', icon: Receipt, bg: 'var(--color-warning-light)', color: 'var(--color-warning)', change: '₹1.2L overdue', up: false },
  { label: 'YTD Revenue', value: '₹1.1Cr', icon: TrendingUp, bg: 'var(--color-success-light)', color: 'var(--color-success)', change: '+18% YoY', up: true },
  { label: 'Trial Companies', value: '6', icon: Building2, bg: 'var(--color-warning-light)', color: 'var(--color-warning)', change: 'Expiring soon', up: false },
];

export function PlatformKpiCards({ className }: { className?: string }) {
  return (
    <section className={classnames(style.root, className)}>
      <div className={style.grid}>
        {KPIS.map(k => {
          const Icon = k.icon;
          return (
            <div key={k.label} className={style.card}>
              <div className={style.cardTop}>
                <div className={style.icon} style={{ background: k.bg }}><Icon size={20} color={k.color} /></div>
                <span className={classnames(style.change, k.up ? style.up : style.down)}>{k.change}</span>
              </div>
              <div className={style.value}>{k.value}</div>
              <div className={style.label}>{k.label}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
