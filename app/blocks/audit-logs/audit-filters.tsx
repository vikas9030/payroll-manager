import classnames from 'classnames';
import style from './audit-filters.module.css';

export function AuditFilters({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <select className={style.select}><option>All Users</option><option>Arjun Sharma</option><option>Priya Nair</option></select>
      <select className={style.select}><option>All Actions</option><option>CREATE</option><option>UPDATE</option><option>DELETE</option><option>LOGIN</option></select>
      <select className={style.select}><option>All Entities</option><option>Employee</option><option>Payroll</option><option>Invoice</option><option>Leave</option></select>
      <input type="date" className={style.select} />
      <input type="date" className={style.select} />
      <input className={style.search} placeholder="Search logs..." />
      <button className={style.btn}>Filter</button>
    </div>
  );
}
