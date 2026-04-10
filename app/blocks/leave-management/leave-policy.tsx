import classnames from 'classnames';
import style from './leave-policy.module.css';

export function LeavePolicy({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Leave Policy</h2>
      <div className={style.grid}>
        <div className={style.formGroup}><label className={style.label}>Free leaves per month</label><input type="number" className={style.input} defaultValue={2} /></div>
        <div className={style.formGroup}><label className={style.label}>Max carry forward days</label><input type="number" className={style.input} defaultValue={10} /></div>
        <div className={style.formGroup}><label className={style.label}>Leave deduction rule</label><select className={style.input}><option>Pro-rata salary deduction</option><option>Full day deduction</option></select></div>
        <div className={style.formGroup}><label className={style.label}>Leave approval required</label><select className={style.input}><option>Yes</option><option>No</option></select></div>
      </div>
      <button className={style.btn}>Save Policy</button>
    </div>
  );
}
