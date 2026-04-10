import { Calculator, FileText, Banknote, Receipt } from 'lucide-react';
import classnames from 'classnames';
import style from './accountant-kpi-cards.module.css';

const KPIS = [
  { label: 'June Payroll', value: '₹24.6L', sub: 'Processed & approved', icon: Calculator, bg: 'var(--color-primary-light)', color: 'var(--color-primary)' },
  { label: 'Payslips Generated', value: '142', sub: 'For June 2025', icon: FileText, bg: 'var(--color-success-light)', color: 'var(--color-success)' },
  { label: 'Pending Payouts', value: '₹3.2L', sub: '14 employees pending', icon: Banknote, bg: 'var(--color-warning-light)', color: 'var(--color-warning)' },
  { label: 'Unpaid Invoices', value: '3', sub: '₹14,999 overdue', icon: Receipt, bg: 'var(--color-danger-light)', color: 'var(--color-danger)' },
];

export function AccountantKpiCards({ className }: { className?: string }) {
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
