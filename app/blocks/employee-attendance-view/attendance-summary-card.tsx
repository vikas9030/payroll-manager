import classnames from 'classnames';
import style from './attendance-summary-card.module.css';

export function AttendanceSummaryCard({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.card}><div className={style.value} style={{ color: 'var(--color-success)' }}>20</div><div className={style.label}>Present</div></div>
      <div className={style.card}><div className={style.value} style={{ color: 'var(--color-danger)' }}>3</div><div className={style.label}>Absent</div></div>
      <div className={style.card}><div className={style.value} style={{ color: 'var(--color-warning)' }}>1</div><div className={style.label}>Half Day</div></div>
      <div className={style.card}><div className={style.value} style={{ color: 'var(--color-info)' }}>2</div><div className={style.label}>On Leave</div></div>
      <div className={style.card}><div className={style.value} style={{ color: 'var(--color-primary)' }}>92%</div><div className={style.label}>Attendance %</div></div>
    </div>
  );
}
