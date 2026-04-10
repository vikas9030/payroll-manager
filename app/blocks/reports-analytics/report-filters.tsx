import classnames from 'classnames';
import style from './report-filters.module.css';

export function ReportFilters({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <select className={style.select}><option>June 2025</option><option>May 2025</option><option>Q1 2025</option><option>FY 2024-25</option></select>
      <select className={style.select}><option>All Departments</option><option>Engineering</option><option>Sales</option></select>
      <select className={style.select}><option>All Employees</option><option>Arjun Sharma</option><option>Priya Nair</option></select>
      <button className={style.btn}>Generate Report</button>
    </div>
  );
}
