import { useState } from 'react';
import classnames from 'classnames';
import style from './date-selector.module.css';

export function DateSelector({ className }: { className?: string }) {
  const [active, setActive] = useState('today');
  const today = new Date().toISOString().split('T')[0];
  return (
    <div className={classnames(style.root, className)}>
      <span className={style.label}>Date:</span>
      <input type="date" className={style.input} defaultValue={today} />
      {[['today','Today'],['week','This Week'],['month','This Month']].map(([k,l]) => (
        <button key={k} className={classnames(style.btn, active === k && style.btnActive)} onClick={() => setActive(k)}>{l}</button>
      ))}
    </div>
  );
}
