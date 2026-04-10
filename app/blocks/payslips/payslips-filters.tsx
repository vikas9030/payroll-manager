import classnames from 'classnames';
import style from './payslips-filters.module.css';

export function PayslipsFilters({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <span className={style.label}>Filters:</span>
      <select className={style.select}><option>June 2025</option><option>May 2025</option><option>April 2025</option></select>
      <select className={style.select}><option>All Departments</option><option>Engineering</option><option>Sales</option></select>
      <select className={style.select}><option>All Status</option><option>Generated</option><option>Pending</option></select>
      <input className={style.search} placeholder="Search employee..." />
      <button className={classnames(style.btn, style.btnPrimary)}>Apply Filters</button>
    </div>
  );
}
