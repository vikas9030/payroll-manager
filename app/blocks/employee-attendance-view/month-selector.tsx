import classnames from 'classnames';
import style from './month-selector.module.css';

export function EmployeeMonthSelector({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <span className={style.label}>Viewing:</span>
      <select className={style.select}><option>June 2025</option><option>May 2025</option><option>April 2025</option></select>
      <select className={style.select}><option>2025</option><option>2024</option></select>
    </div>
  );
}
