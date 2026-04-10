import { Link } from 'react-router';
import classnames from 'classnames';
import style from './hr-leave-requests.module.css';

const REQUESTS = [
  { name: 'Priya Nair', initials: 'PN', dates: 'Jul 2 – Jul 4, 2025 (3 days)', type: 'Casual Leave' },
  { name: 'Rahul Mehta', initials: 'RM', dates: 'Jul 7, 2025 (1 day)', type: 'Sick Leave' },
  { name: 'Anjali Desai', initials: 'AD', dates: 'Jul 10 – Jul 14, 2025 (5 days)', type: 'Annual Leave' },
  { name: 'Suresh Kumar', initials: 'SK', dates: 'Jun 30, 2025 (1 day)', type: 'Half Day' },
];

export function HrLeaveRequests({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <h2 className={style.title}>Pending Leave Requests</h2>
        <Link to="/company/leaves" className={style.link}>View all</Link>
      </div>
      <div className={style.list}>
        {REQUESTS.map(r => (
          <div key={r.name} className={style.item}>
            <div className={style.avatar}>{r.initials}</div>
            <div className={style.info}>
              <div className={style.name}>{r.name}</div>
              <div className={style.dates}>{r.dates}</div>
            </div>
            <span className={style.badge}>{r.type}</span>
            <div className={style.actions}>
              <button className={style.approve}>Approve</button>
              <button className={style.reject}>Reject</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
