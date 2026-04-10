import classnames from 'classnames';
import style from './leave-requests.module.css';

const REQUESTS = [
  { name: 'Priya Nair', type: 'Casual Leave', from: 'Jul 2', to: 'Jul 4', days: 3, reason: 'Personal', status: 'pending' },
  { name: 'Rahul Mehta', type: 'Sick Leave', from: 'Jul 7', to: 'Jul 7', days: 1, reason: 'Fever', status: 'pending' },
  { name: 'Anjali Desai', type: 'Annual Leave', from: 'Jul 10', to: 'Jul 14', days: 5, reason: 'Vacation', status: 'approved' },
  { name: 'Suresh Kumar', type: 'Casual Leave', from: 'Jun 28', to: 'Jun 28', days: 1, reason: 'Personal', status: 'rejected' },
];

export function LeaveRequests({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.title}>Leave Requests</div>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Employee</th><th>Type</th><th>From</th><th>To</th><th>Days</th><th>Reason</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {REQUESTS.map(r => (
              <tr key={r.name + r.from}>
                <td style={{ fontWeight: 600 }}>{r.name}</td>
                <td>{r.type}</td>
                <td>{r.from}</td>
                <td>{r.to}</td>
                <td>{r.days}</td>
                <td>{r.reason}</td>
                <td><span className={classnames(style.badge, style[r.status as keyof typeof style])}>{r.status}</span></td>
                <td>{r.status === 'pending' && <div className={style.actionsCell}><button className={style.approve}>Approve</button><button className={style.reject}>Reject</button></div>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
