import classnames from 'classnames';
import style from './attendance-summary.module.css';

const DATA = [
  { name: 'Arjun Sharma', present: 22, absent: 1, halfDay: 0, leave: 2, holiday: 5, pct: '91.7%' },
  { name: 'Priya Nair', present: 25, absent: 0, halfDay: 1, leave: 0, holiday: 5, pct: '100%' },
  { name: 'Rahul Mehta', present: 20, absent: 3, halfDay: 1, leave: 1, holiday: 5, pct: '83.3%' },
  { name: 'Anjali Desai', present: 24, absent: 1, halfDay: 0, leave: 1, holiday: 5, pct: '96%' },
  { name: 'Suresh Kumar', present: 21, absent: 2, halfDay: 2, leave: 0, holiday: 5, pct: '87.5%' },
];

export function AttendanceSummary({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Monthly Attendance Summary</h2>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Employee</th><th>Present</th><th>Absent</th><th>Half Day</th><th>Leave</th><th>Holiday</th><th>%</th></tr></thead>
          <tbody>
            {DATA.map(d => (
              <tr key={d.name}>
                <td style={{ fontWeight: 600 }}>{d.name}</td>
                <td>{d.present}</td>
                <td>{d.absent}</td>
                <td>{d.halfDay}</td>
                <td>{d.leave}</td>
                <td>{d.holiday}</td>
                <td><span className={style.pct}>{d.pct}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
