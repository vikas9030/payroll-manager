import { Link } from 'react-router';
import classnames from 'classnames';
import style from './hr-attendance-overview.module.css';

const DAYS = [
  { day: 'Mon', pct: 98, count: '139' },
  { day: 'Tue', pct: 96, count: '136' },
  { day: 'Wed', pct: 94, count: '133' },
  { day: 'Thu', pct: 97, count: '138' },
  { day: 'Fri', pct: 95, count: '135' },
];

export function HrAttendanceOverview({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>This Week's Attendance</h2>
      <div className={style.bars}>
        {DAYS.map(d => (
          <div key={d.day} className={style.barRow}>
            <span className={style.barLabel}>{d.day}</span>
            <div className={style.barTrack}>
              <div className={style.barFill} style={{ width: `${d.pct}%`, background: 'var(--color-primary)' }} />
            </div>
            <span className={style.barVal}>{d.count}</span>
          </div>
        ))}
      </div>
      <Link to="/company/attendance" className={style.link}>Manage Attendance →</Link>
    </div>
  );
}
