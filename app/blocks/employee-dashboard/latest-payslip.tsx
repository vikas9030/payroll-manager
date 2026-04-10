import { Download } from 'lucide-react';
import classnames from 'classnames';
import style from './latest-payslip.module.css';

export function LatestPayslip({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Latest Payslip</h2>
      <div className={style.month}>June 2025</div>
      <div className={style.rows}>
        <div className={style.row}><span className={style.key}>Gross Salary</span><span>&#8377;51,333</span></div>
        <div className={style.row}><span className={style.key}>Total Deductions</span><span>&#8377;4,165</span></div>
        <div className={style.row}><span className={style.key}>Net Take-home</span><span>&#8377;47,168</span></div>
      </div>
      <button className={style.btn}><Download size={14} /> Download PDF</button>
    </div>
  );
}
