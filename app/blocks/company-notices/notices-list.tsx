import { Bell } from 'lucide-react';
import classnames from 'classnames';
import style from './notices-list.module.css';

const NOTICES = [
  { title: 'Office will remain closed on July 4 (Independence Day)', date: 'Jun 28, 2025', read: false },
  { title: 'Salary for June 2025 will be credited on June 30', date: 'Jun 25, 2025', read: false },
  { title: 'Medical insurance renewal - action required', date: 'Jun 20, 2025', read: true },
  { title: 'Q2 performance reviews scheduled for July 15-31', date: 'Jun 15, 2025', read: true },
  { title: 'Updated work-from-home policy effective July 1', date: 'Jun 10, 2025', read: true },
];

export function NoticesList({ className, onSelect }: { className?: string; onSelect?: (n: any) => void }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.list}>
        {NOTICES.map((n, i) => (
          <div key={i} className={classnames(style.item, !n.read && style.unread)} onClick={() => onSelect?.(n)}>
            <div className={style.icon}><Bell size={18} /></div>
            <div className={style.content}>
              <div className={style.title}>{n.title}</div>
              <div className={style.date}>{n.date}</div>
            </div>
            {!n.read && <div className={style.dot} />}
          </div>
        ))}
      </div>
    </div>
  );
}
