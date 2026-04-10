import classnames from 'classnames';
import style from './payroll-policy-tab.module.css';

export function PayrollPolicyTab({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.grid2}>
        <div className={style.formGroup}><label className={style.label}>Salary Cycle</label><select className={style.input}><option>Monthly</option><option>Bi-weekly</option></select></div>
        <div className={style.formGroup}><label className={style.label}>Salary Day</label><input type="number" className={style.input} defaultValue={28} min={1} max={31} /></div>
        <div className={style.formGroup}><label className={style.label}>Free Leaves Per Month</label><input type="number" className={style.input} defaultValue={2} /></div>
        <div className={style.formGroup}><label className={style.label}>Leave Deduction Rule</label><select className={style.input}><option>Per day salary</option><option>Full month deduction</option></select></div>
        <div className={style.formGroup}><label className={style.label}>Salary Calculation Basis</label><select className={style.input}><option>Calendar days in month</option><option>Fixed 26 working days</option><option>Fixed 30 days</option></select></div>
        <div className={style.formGroup}><label className={style.label}>Payroll Approval Required</label><select className={style.input}><option>Yes</option><option>No</option></select></div>
      </div>
      <button className={style.btn}>Save Policy</button>
    </div>
  );
}
