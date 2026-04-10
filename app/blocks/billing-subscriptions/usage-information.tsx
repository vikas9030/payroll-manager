import classnames from 'classnames';
import style from './usage-information.module.css';

export function UsageInformation({ className }: { className?: string }) {
  const pct = Math.round((142 / 200) * 100);
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Usage</h2>
      <div className={style.item}>
        <div className={style.label}>
          <span className={style.key}>Employees</span>
          <span className={style.val}>142 / 200</span>
        </div>
        <div className={style.bar}>
          <div className={style.fill} style={{ width: `${pct}%`, background: pct > 80 ? 'var(--color-warning)' : 'var(--color-primary)' }} />
        </div>
        <div className={style.hint}>{pct}% used &middot; 58 slots remaining</div>
      </div>
    </div>
  );
}
