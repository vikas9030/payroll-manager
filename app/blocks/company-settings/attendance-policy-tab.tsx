import classnames from 'classnames';
import style from './attendance-policy-tab.module.css';

export function AttendancePolicyTab({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.formGroup}><label className={style.label}>Attendance Entry Cutoff Time</label><input type="time" className={style.input} defaultValue="10:00" /></div>
      <div className={style.formGroup}><label className={style.label}>Half Day Cutoff</label><input type="time" className={style.input} defaultValue="13:00" /></div>
      <div className={style.formGroup}><label className={style.label}>Work Week</label><select className={style.input}><option>Mon-Fri (5 days)</option><option>Mon-Sat (6 days)</option></select></div>
      <div className={style.formGroup}><label className={style.label}>Attendance Approval Required</label><select className={style.input}><option>No</option><option>Yes</option></select></div>
      <button className={style.btn}>Save Policy</button>
    </div>
  );
}
