import classnames from 'classnames';
import style from './company-details-tab.module.css';

export function CompanyDetailsTab({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.grid2}>
        <div className={style.formGroup}><label className={style.label}>Company Name</label><input className={style.input} defaultValue="TechCorp Solutions" /></div>
        <div className={style.formGroup}><label className={style.label}>Legal Name</label><input className={style.input} defaultValue="TechCorp Solutions Pvt Ltd" /></div>
        <div className={style.formGroup}><label className={style.label}>Company Email</label><input type="email" className={style.input} defaultValue="info@techcorp.in" /></div>
        <div className={style.formGroup}><label className={style.label}>Support Email</label><input type="email" className={style.input} defaultValue="support@techcorp.in" /></div>
        <div className={style.formGroup}><label className={style.label}>Phone</label><input className={style.input} defaultValue="+91 22 1234 5678" /></div>
        <div className={style.formGroup}><label className={style.label}>Website</label><input className={style.input} defaultValue="https://techcorp.in" /></div>
        <div className={style.formGroup}><label className={style.label}>PAN</label><input className={style.input} defaultValue="AAAPL1234C" /></div>
        <div className={style.formGroup}><label className={style.label}>GST Number</label><input className={style.input} defaultValue="27AAAPL1234C1Z5" /></div>
        <div className={style.formGroup}><label className={style.label}>City</label><input className={style.input} defaultValue="Mumbai" /></div>
        <div className={style.formGroup}><label className={style.label}>State</label><input className={style.input} defaultValue="Maharashtra" /></div>
        <div className={style.formGroup}><label className={style.label}>Timezone</label><select className={style.input}><option>Asia/Kolkata (IST +5:30)</option></select></div>
      </div>
      <button className={style.btn}>Save Company Details</button>
    </div>
  );
}
