import { Building2, Users, DollarSign, AlertTriangle, CreditCard, Receipt, TrendingUp, Package } from 'lucide-react';
import classnames from 'classnames';
import style from './platform-kpi-cards.module.css';
import { getCompanies, getTotalMonthlyRevenue } from '~/data/company-store';
import { getPlans } from '~/data/plan-store';

export function PlatformKpiCards({ className }: { className?: string }) {
  const companies = getCompanies();
  const plans = getPlans();
  const activePlans = plans.filter(p => p.status === 'active').length;
  const activeCompanies = companies.filter(c => c.status === 'active').length;
  const trialCompanies = companies.filter(c => c.status === 'trial').length;
  const totalEmployees = companies.reduce((sum, c) => sum + c.employees, 0);
  const monthlyRevenue = getTotalMonthlyRevenue();
  const formattedRevenue = monthlyRevenue >= 100000
    ? `\u20B9${(monthlyRevenue / 100000).toFixed(1)}L`
    : `\u20B9${monthlyRevenue.toLocaleString('en-IN')}`;

  const KPIS = [
    { label: 'Total Companies', value: String(companies.length), icon: Building2, bg: 'var(--color-primary-light)', color: 'var(--color-primary)', change: `${activeCompanies} active`, up: true },
    { label: 'Active Subscriptions', value: String(activeCompanies), icon: CreditCard, bg: 'var(--color-success-light)', color: 'var(--color-success)', change: `${Math.round((activeCompanies / Math.max(companies.length, 1)) * 100)}% active`, up: true },
    { label: 'Monthly Revenue', value: formattedRevenue, icon: DollarSign, bg: 'var(--color-secondary-light)', color: 'var(--color-secondary)', change: '+12% MoM', up: true },
    { label: 'Active Users', value: totalEmployees.toLocaleString('en-IN'), icon: Users, bg: 'var(--color-info-light)', color: 'var(--color-info)', change: 'across all companies', up: true },
    { label: 'Active Plans', value: String(activePlans), icon: Package, bg: 'var(--color-primary-light)', color: 'var(--color-primary)', change: `${plans.length} total plans`, up: true },
    { label: 'Trial Companies', value: String(trialCompanies), icon: AlertTriangle, bg: 'var(--color-warning-light)', color: 'var(--color-warning)', change: 'Expiring soon', up: false },
    { label: 'YTD Revenue', value: '\u20B91.1Cr', icon: TrendingUp, bg: 'var(--color-success-light)', color: 'var(--color-success)', change: '+18% YoY', up: true },
    { label: 'Overdue Invoices', value: '12', icon: Receipt, bg: 'var(--color-warning-light)', color: 'var(--color-warning)', change: '\u20B91.2L overdue', up: false },
  ];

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
