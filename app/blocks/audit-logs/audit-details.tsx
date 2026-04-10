import classnames from 'classnames';
import style from './audit-details.module.css';

export function AuditDetails({ className, log, onClose }: { className?: string; log?: any; onClose?: () => void }) {
  const l = log || { time: 'Jun 28 14:32', user: 'Arjun Sharma', action: 'UPDATE', entity: 'Payroll', detail: 'June 2025 finalized', ip: '192.168.1.1' };
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.title}>Audit Log Detail</div>
      <div className={style.grid2}>
        <div><div className={style.key}>Timestamp</div><div className={style.val}>{l.time}</div></div>
        <div><div className={style.key}>User</div><div className={style.val}>{l.user}</div></div>
        <div><div className={style.key}>Action</div><div className={style.val}>{l.action}</div></div>
        <div><div className={style.key}>Entity</div><div className={style.val}>{l.entity}</div></div>
        <div><div className={style.key}>Details</div><div className={style.val}>{l.detail}</div></div>
        <div><div className={style.key}>IP Address</div><div className={style.val}>{l.ip}</div></div>
      </div>
      <div className={style.changeBox}>
        <div className={style.changeTitle}>Changes Made</div>
        <div className={style.changeRow}>
          <span className={style.changeKey}>Status</span>
          <span className={style.before}>Draft</span>
          <span>&rarr;</span>
          <span className={style.after}>Finalized</span>
        </div>
      </div>
      {onClose && <button className={style.closeBtn} onClick={onClose}>Close</button>}
    </div>
  );
}
