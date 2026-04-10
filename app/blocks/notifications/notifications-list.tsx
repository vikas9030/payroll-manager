import { useState } from 'react';
import { DollarSign, CheckCircle2, Receipt, Bell, AlertTriangle } from 'lucide-react';
import classnames from 'classnames';
import style from './notifications-list.module.css';

const NOTIFS = [
  { icon: DollarSign, bg: 'var(--color-success-light)', color: 'var(--color-success)', message: 'Payroll for June 2025 has been finalized successfully.', time: '2h ago', read: false },
  { icon: CheckCircle2, bg: 'var(--color-primary-light)', color: 'var(--color-primary)', message: 'Your leave application for Jul 2-4 has been approved.', time: '4h ago', read: false },
  { icon: Receipt, bg: 'var(--color-warning-light)', color: 'var(--color-warning)', message: 'Invoice #INV-2025-006 is due in 17 days. Please pay to avoid service interruption.', time: '1d ago', read: true },
  { icon: Bell, bg: 'var(--color-info-light)', color: 'var(--color-info)', message: 'Your subscription renews on July 15, 2025.', time: '2d ago', read: true },
  { icon: AlertTriangle, bg: 'var(--color-danger-light)', color: 'var(--color-danger)', message: 'Payment failed for Invoice #INV-2025-004. Please retry.', time: '3d ago', read: true },
];

export function NotificationsList({ className }: { className?: string }) {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'unread' ? NOTIFS.filter(n => !n.read) : NOTIFS;
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.filterRow}>
        {[['all','All'],['unread','Unread']].map(([k,l]) => (
          <button key={k} className={classnames(style.filterBtn, filter === k && style.filterBtnActive)} onClick={() => setFilter(k)}>{l}</button>
        ))}
      </div>
      <div className={style.list}>
        {filtered.map((n, i) => {
          const Icon = n.icon;
          return (
            <div key={i} className={classnames(style.item, !n.read && style.unread)}>
              <div className={style.iconWrap} style={{ background: n.bg }}><Icon size={18} color={n.color} /></div>
              <div className={style.content}>
                <div className={style.message}>{n.message}</div>
                <div className={style.time}>{n.time}</div>
              </div>
              {!n.read && <div className={style.dot} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
