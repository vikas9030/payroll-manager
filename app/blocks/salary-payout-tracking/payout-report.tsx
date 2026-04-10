import { Download, FileText } from 'lucide-react';
import classnames from 'classnames';
import style from './payout-report.module.css';

export function PayoutReport({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Payout Reports</h2>
      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>Download detailed payout reports with employee details, amounts, UTR numbers, and status.</p>
      <div className={style.actions}>
        <button className={style.btn}><Download size={14} /> Excel Report</button>
        <button className={classnames(style.btn, style.btnPrimary)}><FileText size={14} /> PDF Report</button>
      </div>
    </div>
  );
}
