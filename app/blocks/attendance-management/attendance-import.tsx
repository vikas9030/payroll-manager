import { Upload } from 'lucide-react';
import classnames from 'classnames';
import style from './attendance-import.module.css';

export function AttendanceImport({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Import Attendance</h2>
      <div className={style.dropzone}>
        <div className={style.icon}><Upload size={32} /></div>
        <p className={style.text}>Drag &amp; drop your CSV/Excel file here or <span className={style.link}>browse</span></p>
        <p className={style.hint}>Supports .csv, .xls, .xlsx formats</p>
        <button className={style.btn}><Upload size={14} /> Upload File</button>
      </div>
    </div>
  );
}
