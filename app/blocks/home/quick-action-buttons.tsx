import { Link } from 'react-router';
import { Play, FileText, CalendarCheck, Receipt, UserPlus, Banknote, Settings, BarChart3 } from 'lucide-react';
import classnames from 'classnames';
import style from './quick-action-buttons.module.css';

export interface QuickActionButtonsProps {
  className?: string;
}

const ACTIONS = [
  { label: 'Run Payroll', icon: Play, to: '/company/payroll', bg: 'var(--color-primary-light)', color: 'var(--color-primary)' },
  { label: 'Generate Payslips', icon: FileText, to: '/company/payslips', bg: 'var(--color-secondary-light)', color: 'var(--color-secondary)' },
  { label: 'Mark Attendance', icon: CalendarCheck, to: '/company/attendance', bg: 'var(--color-success-light)', color: 'var(--color-success)' },
  { label: 'Create Invoice', icon: Receipt, to: '/company/invoices', bg: 'var(--color-warning-light)', color: 'var(--color-warning)' },
  { label: 'Add Employee', icon: UserPlus, to: '/company/employees', bg: 'var(--color-info-light)', color: 'var(--color-info)' },
  { label: 'Payout Tracking', icon: Banknote, to: '/company/payouts', bg: 'var(--color-success-light)', color: 'var(--color-success)' },
  { label: 'View Reports', icon: BarChart3, to: '/company/reports', bg: 'var(--color-primary-light)', color: 'var(--color-primary)' },
  { label: 'Settings', icon: Settings, to: '/company/settings', bg: 'var(--color-bg-muted)', color: 'var(--color-text-secondary)' },
];

export function QuickActionButtons({ className }: QuickActionButtonsProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Quick Actions</h2>
      <div className={style.grid}>
        {ACTIONS.map(a => {
          const Icon = a.icon;
          return (
            <Link key={a.label} to={a.to} className={style.action}>
              <div className={style.actionIcon} style={{ background: a.bg }}>
                <Icon size={18} color={a.color} />
              </div>
              <span className={style.actionLabel}>{a.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
