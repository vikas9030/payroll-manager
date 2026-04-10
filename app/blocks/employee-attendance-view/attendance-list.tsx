import classnames from 'classnames';
import style from './attendance-list.module.css';

const RECORDS = [
  { date: 'Jun 28, Sat', status: 'Weekend', note: '' },
  { date: 'Jun 27, Fri', status: 'Present', note: '' },
  { date: 'Jun 26, Thu', status: 'Present', note: '' },
  { date: 'Jun 25, Wed', status: 'Absent', note: 'Not recorded' },
  { date: 'Jun 24, Tue', status: 'Present', note: '' },
  { date: 'Jun 23, Mon', status: 'Leave', note: 'Casual leave approved' },
];

export function EmployeeAttendanceList({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.title}>Daily Attendance</div>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Date</th><th>Status</th><th>Remarks</th></tr></thead>
          <tbody>
            {RECORDS.map(r => (
              <tr key={r.date}>
                <td>{r.date}</td>
                <td><span className={classnames(style.badge, style[r.status as keyof typeof style])}>{r.status}</span></td>
                <td>{r.note || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
