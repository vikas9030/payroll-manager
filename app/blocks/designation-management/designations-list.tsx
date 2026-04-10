import classnames from 'classnames';
import style from './designations-list.module.css';

const DESIGNATIONS = [
  { name: 'Software Engineer', description: 'Develops software applications', count: 34, status: 'active' },
  { name: 'Senior Engineer', description: 'Senior software development', count: 18, status: 'active' },
  { name: 'HR Manager', description: 'Manages HR operations', count: 3, status: 'active' },
  { name: 'Accountant', description: 'Handles accounts and finance', count: 6, status: 'active' },
  { name: 'Sales Executive', description: 'Sales and business development', count: 22, status: 'active' },
  { name: 'Operations Head', description: 'Leads operational activities', count: 2, status: 'active' },
];

export function DesignationsList({ className, onEdit }: { className?: string; onEdit?: (d: any) => void }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Designation</th><th>Description</th><th>Employees</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {DESIGNATIONS.map(d => (
              <tr key={d.name}>
                <td style={{ fontWeight: 600 }}>{d.name}</td>
                <td>{d.description}</td>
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
