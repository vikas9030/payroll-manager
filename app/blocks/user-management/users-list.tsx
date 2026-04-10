import classnames from 'classnames';
import style from './users-list.module.css';

const USERS = [
  { name: 'Arjun Sharma', email: 'arjun@techcorp.in', role: 'company_admin', lastLogin: 'Jun 28, 2025', status: 'active' },
  { name: 'Priya Nair', email: 'priya@techcorp.in', role: 'hr_manager', lastLogin: 'Jun 27, 2025', status: 'active' },
  { name: 'Anjali Desai', email: 'anjali@techcorp.in', role: 'accountant', lastLogin: 'Jun 26, 2025', status: 'active' },
  { name: 'Rahul Mehta', email: 'rahul@techcorp.in', role: 'employee', lastLogin: 'Jun 25, 2025', status: 'active' },
  { name: 'Suresh Kumar', email: 'suresh@techcorp.in', role: 'employee', lastLogin: 'Jun 20, 2025', status: 'inactive' },
];

function initials(name: string) { return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2); }

export function UsersList({ className, onEdit }: { className?: string; onEdit?: (u: any) => void }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>User</th><th>Email</th><th>Role</th><th>Last Login</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {USERS.map(u => (
              <tr key={u.email}>
                <td><div className={style.nameCell}><div className={style.avatar}>{initials(u.name)}</div>{u.name}</div></td>
                <td>{u.email}</td>
                <td><span className={style.role}>{u.role.replace('_',' ')}</span></td>
                <td>{u.lastLogin}</td>
                <td><span className={classnames(style.badge, style[u.status as keyof typeof style])}>{u.status}</span></td>
                <td><div className={style.actionsCell}>
                  <button className={style.btn} onClick={() => onEdit?.(u)}>Edit</button>
                  <button className={style.btn}>Reset PW</button>
                  <button className={style.btn}>{u.status === 'active' ? 'Deactivate' : 'Activate'}</button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
