import classnames from 'classnames';
import style from './failed-payout-handling.module.css';

export function FailedPayoutHandling({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Failed Payouts</h2>
      <div className={style.item}>
        <div className={style.info}>
          <div className={style.name}>Rahul Mehta &middot; &#8377;47,168</div>
          <div className={style.reason}>Bank account ICICI XXXXXX3456 returned error: Invalid account number</div>
        </div>
        <button className={style.retryBtn}>Retry Payout</button>
      </div>
    </div>
  );
}
