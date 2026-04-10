import style from './attendance-management.module.css';
import { DateSelector } from '~/blocks/attendance-management/date-selector';
import { AttendanceMarking } from '~/blocks/attendance-management/attendance-marking';
import { AttendanceSummary } from '~/blocks/attendance-management/attendance-summary';
import { AttendanceImport } from '~/blocks/attendance-management/attendance-import';
import { AttendanceReport } from '~/blocks/attendance-management/attendance-report';

export default function AttendanceManagement() {
  return (
    <div className={style.root}>
      <h1 className={style.pageTitle}>Attendance Management</h1>
      <DateSelector />
      <AttendanceMarking />
      <div style={{ marginTop: 'var(--space-6)' }}><AttendanceSummary /></div>
      <div className={style.grid2}>
        <AttendanceImport />
        <AttendanceReport />
      </div>
    </div>
  );
}
