import classnames from 'classnames';
import style from './renewal-information.module.css';

export function RenewalInformation({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Renewal Information</h2>
      <div className={style.rows}>
        <div className={style.row}><span className={style.key}>Next Renewal Date</span><span className={style.val}>July 15, 2025</span></div>
        <div className={style.row}><span className={style.key}>Days Until Renewal</span><span className={classnames(style.val, style.urgent)}>17 days</span></div>
        <div className={style.row}><span className={style.key}>Renewal Amount</span><span className={style.val}>&#8377;9,999</span></div>
        <div className={style.row}><span className={style.key}>Billing Cycle</span><span className={style.val}>Monthly</span></div>
        <div className={style.row}><span className={style.key}>Auto-Renewal</span><span className={style.val} style={{ color: 'var(--color-success)' }}>Enabled</span></div>
      </div>
    </div>
  );
}
