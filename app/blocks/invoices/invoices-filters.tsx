import classnames from 'classnames';
import style from './invoices-filters.module.css';

export function InvoicesFilters({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <select className={style.select}><option value="">All Status</option><option>Draft</option><option>Unpaid</option><option>Paid</option><option>Overdue</option><option>Cancelled</option></select>
      <input type="date" className={style.select} />
      <input type="date" className={style.select} />
      <input className={style.search} placeholder="Search invoice #..." />
      <button className={style.btn}>Filter</button>
    </div>
  );
}
