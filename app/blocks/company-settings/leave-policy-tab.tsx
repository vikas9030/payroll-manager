import classnames from 'classnames';
import style from './leave-policy-tab.module.css';

export function LeavePolicyTab({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.grid2}>
        <div className={style.formGroup}><label className={style.label}>Casual Leave (days/year)</label><input type="number" className={style.input} defaultValue={12} /></div>
        <div className={style.formGroup}><label className={style.label}>Sick Leave (days/year)</label><input type="number" className={style.input} defaultValue={10} /></div>
        <div className={style.formGroup}><label className={style.label}>Annual Leave (days/year)</label><input type="number" className={style.input} defaultValue={15} /></div>
        <div className={style.formGroup}><label className={style.label}>Max Carry Forward</label><input type="number" className={style.input} defaultValue={10} /></div>
        <div className={style.formGroup}><label className={style.label}>Leave Approval Required</label><select className={style.input}><option>Yes</option><option>No</option></select></div>
        <div className={style.formGroup}><label className={style.label}>Carry Forward Period</label><select className={style.input}><option>Calendar Year</option><option>Financial Year</option></select></div>
      </div>
      <button className={style.btn}>Save Leave Policy</button>
    </div>
  );
}
