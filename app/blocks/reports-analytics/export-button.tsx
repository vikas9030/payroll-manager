import { Download, FileText } from 'lucide-react';
import classnames from 'classnames';
import style from './export-button.module.css';

export function ExportButton({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <button className={style.btn}><Download size={14} /> Export Excel</button>
      <button className={classnames(style.btn, style.btnPrimary)}><FileText size={14} /> Export PDF</button>
    </div>
  );
}
