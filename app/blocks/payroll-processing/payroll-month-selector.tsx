import classnames from 'classnames';
import style from './payroll-month-selector.module.css';

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

export function PayrollMonthSelector({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <span className={style.label}>Payroll Period:</span>
      <select className={style.select}>{MONTHS.map(m => <option key={m}>{m}</option>)}</select>
      <select className={style.select}><option>2025</option><option>2024</option></select>
      <div className={style.info}>
        Last run: June 28, 2025
        <span className={style.badge}>Finalized</span>
      </div>
    </div>
  );
}
