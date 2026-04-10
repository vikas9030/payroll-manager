import classnames from 'classnames';
import style from './tax-settings-tab.module.css';

export function TaxSettingsTab({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.section}>
        <div className={style.sectionTitle}>PF Settings</div>
        <div className={style.grid2}>
          <div className={style.formGroup}><label className={style.label}>Employee PF %</label><input type="number" className={style.input} defaultValue={12} /></div>
          <div className={style.formGroup}><label className={style.label}>Employer PF %</label><input type="number" className={style.input} defaultValue={12} /></div>
        </div>
      </div>
      <div className={style.section}>
        <div className={style.sectionTitle}>ESI Settings</div>
        <div className={style.grid2}>
          <div className={style.formGroup}><label className={style.label}>Employee ESI %</label><input type="number" className={style.input} defaultValue={0.75} /></div>
          <div className={style.formGroup}><label className={style.label}>Employer ESI %</label><input type="number" className={style.input} defaultValue={3.25} /></div>
        </div>
      </div>
      <div className={style.section}>
        <div className={style.sectionTitle}>Professional Tax</div>
        <div className={style.grid2}>
          <div className={style.formGroup}><label className={style.label}>Monthly PT Amount (&#8377;)</label><input type="number" className={style.input} defaultValue={200} /></div>
          <div className={style.formGroup}><label className={style.label}>Applicable State</label><input className={style.input} defaultValue="Maharashtra" /></div>
        </div>
      </div>
      <button className={style.btn}>Save Tax Settings</button>
    </div>
  );
}
