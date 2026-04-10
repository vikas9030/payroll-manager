import style from './employee-attendance-view.module.css';
import { EmployeeMonthSelector } from '~/blocks/employee-attendance-view/month-selector';
import { AttendanceSummaryCard } from '~/blocks/employee-attendance-view/attendance-summary-card';
import { AttendanceCalendar } from '~/blocks/employee-attendance-view/attendance-calendar';
import { EmployeeAttendanceList } from '~/blocks/employee-attendance-view/attendance-list';

export default function EmployeeAttendanceView() {
  return (
    <div className={style.root}>
      <h1 className={style.pageTitle}>My Attendance</h1>
      <EmployeeMonthSelector />
      <AttendanceSummaryCard />
      <div className={style.section}><AttendanceCalendar /></div>
      <EmployeeAttendanceList />
    </div>
  );
}
