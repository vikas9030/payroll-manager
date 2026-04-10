import { DollarSign, CheckCircle2, Bell } from 'lucide-react';
import classnames from 'classnames';
import style from './recent-notifications.module.css';

const NOTIFS = [
  { icon: DollarSign, bg: 'var(--color-success-light)', color: 'var(--color-success)', msg: 'Your June payslip is ready for download.', time: '2h ago' },
  { icon: CheckCircle2, bg: 'var(--color-primary-light)', color: 'var(--color-primary)', msg: 'Leave application for Jul 7 approved.', time: '1d ago' },
  { icon: Bell, bg: 'var(--color-info-light)', color: 'var(--color-info)', msg: 'Company notice: Office closed on Jul 4 (Independence Day).', time: '2d ago' },
];

export function EmployeeRecentNotifications({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Recent Notifications</h2>
      <div className={style.list}>
        {NOTIFS.map((n, i) => {
          const Icon = n.icon;
          return (
            <div key={i} className={style.item}>
              <div className={style.icon} style={{ background: n.bg }}><Icon size={16} color={n.color} /></div>
              <div>
                <div className={style.msg}>{n.msg}</div>
                <div className={style.time}>{n.time}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
