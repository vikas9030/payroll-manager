import { Link } from 'react-router';
import classnames from 'classnames';
import style from './attendance-overview.module.css';

export function AttendanceOverview({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Today&apos;s Attendance – Jun 28</h2>
      <div className={style.summary}>
        <div className={style.stat} style={{ background: 'var(--color-success-light)' }}>
          <div className={style.val} style={{ color: 'var(--color-success)' }}>136</div>
          <div className={style.key}>Present</div>
        </div>
        <div className={style.stat} style={{ background: 'var(--color-danger-light)' }}>
          <div className={style.val} style={{ color: 'var(--color-danger)' }}>4</div>
          <div className={style.key}>Absent</div>
        </div>
        <div className={style.stat} style={{ background: 'var(--color-warning-light)' }}>
          <div className={style.val} style={{ color: 'var(--color-warning)' }}>2</div>
          <div className={style.key}>Half Day</div>
        </div>
        <div className={style.stat} style={{ background: 'var(--color-info-light)' }}>
          <div className={style.val} style={{ color: 'var(--color-info)' }}>8</div>
          <div className={style.key}>On Leave</div>
        </div>
      </div>
      <Link to="/company/attendance" className={style.link}>Manage Attendance →</Link>
    </div>
  );
}
