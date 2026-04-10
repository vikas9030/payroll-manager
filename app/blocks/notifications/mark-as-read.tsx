import { CheckCheck } from 'lucide-react';
import classnames from 'classnames';
import style from './mark-as-read.module.css';

export function MarkAsRead({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <button className={classnames(style.btn, style.btnPrimary)}><CheckCheck size={14} /> Mark All as Read</button>
      <button className={style.btn}>Clear All</button>
    </div>
  );
}
