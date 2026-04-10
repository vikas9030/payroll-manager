import { Link } from 'react-router';
import { FileText, CheckCircle2, DollarSign, UserPlus, AlertTriangle, Receipt } from 'lucide-react';
import classnames from 'classnames';
import style from './recent-activity-feed.module.css';

export interface RecentActivityFeedProps {
  className?: string;
}

const ACTIVITIES = [
  { icon: DollarSign, bg: 'var(--color-success-light)', color: 'var(--color-success)', action: 'Payroll processed for June 2025', meta: 'By Arjun Sharma · 142 employees · ₹24.6L', time: '2h ago' },
  { icon: CheckCircle2, bg: 'var(--color-primary-light)', color: 'var(--color-primary)', action: 'Leave approved for Priya Nair (3 days)', meta: 'By HR Manager · Casual Leave', time: '4h ago' },
  { icon: FileText, bg: 'var(--color-secondary-light)', color: 'var(--color-secondary)', action: 'Payslips generated for 142 employees', meta: 'By Payroll Officer · June 2025', time: '5h ago' },
  { icon: Receipt, bg: 'var(--color-warning-light)', color: 'var(--color-warning)', action: 'Invoice #INV-2025-006 generated', meta: 'Pro Plan renewal · ₹14,999', time: '1d ago' },
  { icon: UserPlus, bg: 'var(--color-info-light)', color: 'var(--color-info)', action: 'New employee onboarded: Rahul Mehta', meta: 'Engineering Dept · Software Engineer', time: '2d ago' },
  { icon: AlertTriangle, bg: 'var(--color-danger-light)', color: 'var(--color-danger)', action: 'Payment failed for Invoice #INV-2025-004', meta: 'Razorpay order · ₹9,999 · Retry needed', time: '3d ago' },
];

export function RecentActivityFeed({ className }: RecentActivityFeedProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <h2 className={style.title}>Recent Activity</h2>
        <Link to="/company/audit-logs" className={style.viewAll}>View all →</Link>
      </div>
      <div className={style.feed}>
        {ACTIVITIES.map((a, i) => {
          const Icon = a.icon;
          return (
            <div key={i} className={style.item}>
              <div className={style.iconWrap} style={{ background: a.bg }}>
                <Icon size={16} color={a.color} />
              </div>
              <div className={style.content}>
                <div className={style.action}>{a.action}</div>
                <div className={style.meta}>{a.meta}</div>
              </div>
              <div className={style.time}>{a.time}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
