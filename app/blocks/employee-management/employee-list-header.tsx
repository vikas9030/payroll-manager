import classnames from 'classnames';
import style from './employee-list-header.module.css';

export function EmployeeListHeader({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.left}>
        <h1 className={style.title}>Employee Management</h1>
        <p className={style.subtitle}>Manage all employees, departments, and designations.</p>
      </div>
      <div className={style.controls}>
        <input className={style.search} placeholder="Search employees..." />
        <select className={style.select}><option value="">All Departments</option><option>Engineering</option><option>Sales</option><option>HR &amp; Admin</option><option>Finance</option></select>
        <select className={style.select}><option value="">All Status</option><option>Active</option><option>Inactive</option><option>On Notice</option></select>
      </div>
    </div>
  );
}
