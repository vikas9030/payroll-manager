import classnames from 'classnames';
import style from './departments-list.module.css';
import { getDepartments } from '~/data/department-store';
import { useCurrentUser } from '~/hooks/use-auth';

function getInitials(name: string) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

export function DepartmentsList({ className, onEdit }: { className?: string; onEdit?: (d: any) => void }) {
  const user = useCurrentUser();
  const allDepts = getDepartments();

  // assignedDepartmentIds is now string[] from Supabase; show all for now until dept service migration
  const depts = allDepts;

  return (
    <div className={classnames(style.root, className)}>
      {user.role === 'hr_manager' && depts.length === 0 && (
        <div className={style.emptyMsg}>
          No departments have been assigned to you yet. Contact your Company Admin.
        </div>
      )}
      {depts.length > 0 && (
        <div className={style.tableWrap}>
          <table className={style.table}>
            <thead>
              <tr>
                <th>Department</th>
                <th>Description</th>
                <th>Head</th>
                <th>Employees</th>
                <th>Status</th>
                {user.role !== 'hr_manager' && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {depts.map(d => (
                <tr key={d.id}>
                  <td>
                    <div className={style.deptCell}>
                      <div className={style.deptAvatar}>{getInitials(d.name)}</div>
                      <span style={{ fontWeight: 600 }}>{d.name}</span>
                    </div>
                  </td>
                  <td>{d.description}</td>
                  <td>{d.head}</td>
                  <td>{d.count}</td>
                  <td>
                    <span className={classnames(style.badge, style[d.status as keyof typeof style])}>
                      {d.status}
                    </span>
                  </td>
                  {user.role !== 'hr_manager' && (
                    <td>
                      <div className={style.actionsCell}>
                        <button className={style.actionBtn} onClick={() => onEdit?.(d)}>Edit</button>
                        <button className={style.actionBtn}>Delete</button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
