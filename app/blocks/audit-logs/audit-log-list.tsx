import classnames from 'classnames';
import style from './audit-log-list.module.css';

const LOGS = [
  { time: 'Jun 28 14:32', user: 'Arjun Sharma', action: 'UPDATE', entity: 'Payroll', detail: 'June 2025 finalized', ip: '192.168.1.1' },
  { time: 'Jun 28 10:15', user: 'Priya Nair', action: 'CREATE', entity: 'Employee', detail: 'Rahul Mehta added', ip: '192.168.1.2' },
  { time: 'Jun 27 16:45', user: 'Anjali Desai', action: 'LOGIN', entity: 'Auth', detail: 'Logged in successfully', ip: '192.168.1.3' },
  { time: 'Jun 27 11:20', user: 'Arjun Sharma', action: 'UPDATE', entity: 'Settings', detail: 'PF settings updated', ip: '192.168.1.1' },
  { time: 'Jun 26 09:00', user: 'Priya Nair', action: 'UPDATE', entity: 'Leave', detail: 'Approved leave for Suresh Kumar', ip: '192.168.1.2' },
];

export function AuditLogList({ className, onView }: { className?: string; onView?: (l: any) => void }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Timestamp</th><th>User</th><th>Action</th><th>Entity</th><th>Details</th><th>IP</th><th>View</th></tr></thead>
          <tbody>
            {LOGS.map((l, i) => (
              <tr key={i}>
                <td style={{ fontFamily: 'var(--family-mono)', fontSize: 'var(--text-xs)' }}>{l.time}</td>
                <td style={{ fontWeight: 600 }}>{l.user}</td>
                <td><span className={classnames(style.action, style[l.action as keyof typeof style])}>{l.action}</span></td>
                <td>{l.entity}</td>
                <td>{l.detail}</td>
                <td style={{ fontFamily: 'var(--family-mono)', fontSize: 'var(--text-xs)' }}>{l.ip}</td>
                <td><button className={style.btn} onClick={() => onView?.(l)}>View</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
