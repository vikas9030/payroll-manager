import classnames from 'classnames';
import style from './attendance-calendar.module.css';

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const JUNE_2025 = [
  null, null, null, null, null, null, 'weekend',  // Jun starts on Sunday
  'present', 'present', 'present', 'present', 'present', 'weekend', 'weekend',
  'present', 'present', 'absent', 'present', 'present', 'weekend', 'weekend',
  'present', 'leave', 'present', 'present', 'absent', 'weekend', 'weekend',
  'present', 'present', 'present', null, null, null, null,
];

export function AttendanceCalendar({ className }: { className?: string }) {
  const cells = [null, null, null, null, null, 'weekend'];
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.title}>June 2025 Attendance Calendar</div>
      <div className={style.days}>
        {DAYS_OF_WEEK.map(d => <div key={d} className={style.dayHeader}>{d}</div>)}
        {JUNE_2025.map((s, i) => (
          <div key={i} className={classnames(style.day, s ? style[s as keyof typeof style] : style.empty)}>
            {s !== null && i > 0 ? (i % 7 === 0 ? Math.floor(i / 7) * 7 - 5 : '') : ''}
            {i + 1 <= 30 && s !== null ? String(i < 6 ? '' : i - 5) : ''}
          </div>
        ))}
      </div>
    </div>
  );
}
