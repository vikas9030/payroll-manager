import classnames from 'classnames';
import style from './departments-list.module.css';

const DEPTS = [
  { name: 'Engineering', description: 'Software development and R&D', head: 'Arjun Sharma', count: 58, status: 'active' },
  { name: 'Sales & Marketing', description: 'Business development', head: 'Suresh Kumar', count: 32, status: 'active' },
  { name: 'HR & Admin', description: 'Human resources and administration', head: 'Priya Nair', count: 18, status: 'active' },
  { name: 'Finance', description: 'Accounts and finance', head: 'Anjali Desai', count: 14, status: 'active' },
  { name: 'Operations', description: 'Business operations', head: 'Deepa Pillai', count: 20, status: 'active' },
];

export function DepartmentsList({ className, onEdit }: { className?: string; onEdit?: (d: any) => void }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Department</th><th>Description</th><th>Head</th><th>Employees</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {DEPTS.map(d => (
              <tr key={d.name}>
                <td style={{ fontWeight: 600 }}>{d.name}</td>
                <td>{d.description}</td>
                <td>{d.head}</td>
                <td>{d.count}</td>
                <td><span className={classnames(style.badge, style[d.status as keyof typeof style])}>{d.status}</span></td>
                <td><div className={style.actionsCell}>
                  <button className={style.actionBtn} onClick={() => onEdit?.(d)}>Edit</button>
                  <button className={style.actionBtn}>Delete</button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
