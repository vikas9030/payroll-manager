import classnames from 'classnames';
import style from './employees-table.module.css';
import { useCurrentUser } from '~/hooks/use-auth';
import { getDepartments } from '~/data/department-store';

const EMPLOYEES = [
  { id: 'EMP001', name: 'Arjun Sharma', dept: 'Engineering', designation: 'Senior Engineer', email: 'arjun@techcorp.in', phone: '9876543210', joined: 'Jan 15, 2022', status: 'active' },
  { id: 'EMP002', name: 'Priya Nair', dept: 'HR & Admin', designation: 'HR Manager', email: 'priya@techcorp.in', phone: '9876543211', joined: 'Mar 1, 2021', status: 'active' },
  { id: 'EMP003', name: 'Rahul Mehta', dept: 'Engineering', designation: 'Software Engineer', email: 'rahul@techcorp.in', phone: '9876543212', joined: 'Jun 12, 2024', status: 'active' },
  { id: 'EMP004', name: 'Anjali Desai', dept: 'Finance', designation: 'Accountant', email: 'anjali@techcorp.in', phone: '9876543213', joined: 'Sep 5, 2022', status: 'active' },
  { id: 'EMP005', name: 'Suresh Kumar', dept: 'Sales', designation: 'Sales Executive', email: 'suresh@techcorp.in', phone: '9876543214', joined: 'Feb 20, 2023', status: 'notice' },
  { id: 'EMP006', name: 'Deepa Pillai', dept: 'Operations', designation: 'Operations Head', email: 'deepa@techcorp.in', phone: '9876543215', joined: 'Apr 8, 2020', status: 'active' },
];

function getInitials(name: string) { return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2); }

export function EmployeesTable({ className, onView, onEdit }: { className?: string; onView?: (e: any) => void; onEdit?: (e: any) => void }) {
  const currentUser = useCurrentUser();
  const allDepts = getDepartments();

  // For HR: only show employees whose dept is in their assigned list
  const visibleDeptNames = currentUser.role === 'hr_manager'
    ? allDepts
        .filter(d => currentUser.assignedDepartmentIds.includes(d.id))
        .map(d => d.name)
    : null; // null = show all

  const employees = visibleDeptNames
    ? EMPLOYEES.filter(e => visibleDeptNames.some(name => e.dept.toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes(e.dept.toLowerCase())))
    : EMPLOYEES;

  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Employee</th><th>Department</th><th>Designation</th><th>Email</th><th>Phone</th><th>Joined</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {employees.map(e => (
              <tr key={e.id}>
                <td><div className={style.nameCell}><div className={style.avatar}>{getInitials(e.name)}</div><div><div className={style.name}>{e.name}</div><div className={style.code}>{e.id}</div></div></div></td>
                <td>{e.dept}</td>
                <td>{e.designation}</td>
                <td>{e.email}</td>
                <td>{e.phone}</td>
                <td>{e.joined}</td>
                <td><span className={classnames(style.badge, style[e.status as keyof typeof style])}>{e.status}</span></td>
                <td><div className={style.actionsCell}>
                  <button className={style.actionBtn} onClick={() => onView?.(e)}>View</button>
                  <button className={style.actionBtn} onClick={() => onEdit?.(e)}>Edit</button>
                  <button className={style.actionBtn}>Delete</button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={style.pagination}>
        <span>Showing {employees.length} employee{employees.length !== 1 ? 's' : ''}</span>
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          <button className={style.pageBtn}>&lsaquo; Prev</button>
          <button className={style.pageBtn}>Next &rsaquo;</button>
        </div>
      </div>
    </div>
  );
}
