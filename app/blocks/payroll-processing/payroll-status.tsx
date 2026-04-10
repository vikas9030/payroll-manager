import classnames from 'classnames';
import style from './payroll-status.module.css';

export function PayrollStatus({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.card}><div className={style.value}>142</div><div className={style.label}>Total Employees</div><span className={classnames(style.statusBadge, style.finalized)}>All Processed</span></div>
      <div className={style.card}><div className={style.value}>₹24.6L</div><div className={style.label}>Gross Payroll</div><span className={classnames(style.statusBadge, style.finalized)}>Calculated</span></div>
      <div className={style.card}><div className={style.value}>₹1.8L</div><div className={style.label}>Total Deductions</div><span className={classnames(style.statusBadge, style.finalized)}>PF + ESI + PT</span></div>
      <div className={style.card}><div className={style.value}>₹22.8L</div><div className={style.label}>Net Payroll</div><span className={classnames(style.statusBadge, style.finalized)}>Finalized</span></div>
    </div>
  );
}
