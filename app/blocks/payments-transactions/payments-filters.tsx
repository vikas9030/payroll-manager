import classnames from 'classnames';
import style from './payments-filters.module.css';

export function PaymentsFilters({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <select className={style.select}><option>All Status</option><option>Success</option><option>Failed</option><option>Pending</option><option>Refunded</option></select>
      <select className={style.select}><option>All Types</option><option>Invoice</option><option>Subscription</option></select>
      <input type="date" className={style.select} />
      <input type="date" className={style.select} />
      <input className={style.search} placeholder="Search payment ID..." />
      <button className={style.btn}>Filter</button>
    </div>
  );
}
