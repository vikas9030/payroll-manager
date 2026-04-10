import { Download, FileText } from 'lucide-react';
import classnames from 'classnames';
import style from './attendance-report.module.css';

export function AttendanceReport({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <h2 className={style.title}>Attendance Reports</h2>
        <div className={style.actions}>
          <button className={style.btn}><Download size={14} /> Export Excel</button>
          <button className={classnames(style.btn, style.btnPrimary)}><FileText size={14} /> Download PDF</button>
        </div>
      </div>
      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>Generate detailed attendance reports for any period. Filter by employee, department, or date range and export in multiple formats.</p>
    </div>
  );
}
