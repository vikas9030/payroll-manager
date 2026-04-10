import classnames from 'classnames';
import style from './attendance-summary.module.css';

export function EmployeeAttendanceSummary({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>June Attendance</h2>
      <div className={style.grid}>
        <div className={style.stat} style={{ background: 'var(--color-success-light)' }}><div className={style.val} style={{ color: 'var(--color-success)' }}>20</div><div className={style.key}>Present</div></div>
        <div className={style.stat} style={{ background: 'var(--color-danger-light)' }}><div className={style.val} style={{ color: 'var(--color-danger)' }}>3</div><div className={style.key}>Absent</div></div>
        <div className={style.stat} style={{ background: 'var(--color-warning-light)' }}><div className={style.val} style={{ color: 'var(--color-warning)' }}>1</div><div className={style.key}>Half Day</div></div>
        <div className={style.stat} style={{ background: 'var(--color-info-light)' }}><div className={style.val} style={{ color: 'var(--color-info)' }}>2</div><div className={style.key}>On Leave</div></div>
      </div>
    </div>
  );
}
