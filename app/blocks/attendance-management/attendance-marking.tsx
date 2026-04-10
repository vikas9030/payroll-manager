import classnames from 'classnames';
import style from './attendance-marking.module.css';

const EMPLOYEES = [
  { id: 'EMP001', name: 'Arjun Sharma', dept: 'Engineering' },
  { id: 'EMP002', name: 'Priya Nair', dept: 'HR & Admin' },
  { id: 'EMP003', name: 'Rahul Mehta', dept: 'Engineering' },
  { id: 'EMP004', name: 'Anjali Desai', dept: 'Finance' },
  { id: 'EMP005', name: 'Suresh Kumar', dept: 'Sales' },
];

const STATUSES = ['Present', 'Absent', 'Half Day', 'Paid Leave', 'Unpaid Leave', 'Holiday', 'Week Off'];

export function AttendanceMarking({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <span className={style.title}>Mark Attendance</span>
        <div className={style.bulkRow}>
          <select className={style.select}><option>Mark All As...</option>{STATUSES.map(s => <option key={s}>{s}</option>)}</select>
          <button className={classnames(style.btn, style.btnPrimary)}>Apply to All</button>
          <button className={classnames(style.btn, style.btnSuccess)}>Save Attendance</button>
        </div>
      </div>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Employee</th><th>Code</th><th>Department</th><th>Status</th><th>Notes</th></tr></thead>
          <tbody>
            {EMPLOYEES.map(e => (
              <tr key={e.id}>
                <td style={{ fontWeight: 600 }}>{e.name}</td>
                <td style={{ fontFamily: 'var(--family-mono)', fontSize: 'var(--text-xs)' }}>{e.id}</td>
                <td>{e.dept}</td>
                <td><select className={style.statusSelect} defaultValue="Present">{STATUSES.map(s => <option key={s}>{s}</option>)}</select></td>
                <td><input style={{ width: '100%', padding: '4px 8px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: 'var(--text-xs)', background: 'var(--color-bg-card)', color: 'var(--color-text)' }} placeholder="Optional note" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
