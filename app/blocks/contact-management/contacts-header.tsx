import classnames from 'classnames';
import style from './contacts-header.module.css';

export function ContactsHeader({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h1 className={style.title}>Contact Management</h1>
      <div className={style.controls}>
        <input className={style.search} placeholder="Search contacts..." />
        <select className={style.select}><option value="">All Types</option><option>Primary</option><option>Billing</option><option>HR</option><option>Finance</option><option>Technical</option></select>
      </div>
    </div>
  );
}
