import classnames from 'classnames';
import style from './leave-requests.module.css';

const REQUESTS = [
  { type: 'Sick Leave', from: 'Jul 7, 2025', to: 'Jul 7, 2025', days: 1, status: 'pending', applied: 'Jun 28' },
  { type: 'Casual Leave', from: 'Jun 23, 2025', to: 'Jun 23, 2025', days: 1, status: 'approved', applied: 'Jun 20' },
  { type: 'Annual Leave', from: 'Jan 5, 2025', to: 'Jan 9, 2025', days: 5, status: 'approved', applied: 'Dec 28' },
];

export function EmployeeLeaveRequests({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.title}>My Leave Requests</div>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Leave Type</th><th>From</th><th>To</th><th>Days</th><th>Applied On</th><th>Status</th></tr></thead>
          <tbody>
            {REQUESTS.map((r, i) => (
              <tr key={i}>
                <td>{r.type}</td>
                <td>{r.from}</td>
                <td>{r.to}</td>
                <td>{r.days}</td>
                <td>{r.applied}</td>
                <td><span className={classnames(style.badge, style[r.status as keyof typeof style])}>{r.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
