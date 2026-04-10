import style from './employee-dashboard.module.css';
import { WelcomeMessage } from '~/blocks/employee-dashboard/welcome-message';
import { EmployeeKpiCards } from '~/blocks/employee-dashboard/employee-kpi-cards';
import { EmployeeAttendanceSummary } from '~/blocks/employee-dashboard/attendance-summary';
import { EmployeeLeaveBalance } from '~/blocks/employee-dashboard/leave-balance';
import { LatestPayslip } from '~/blocks/employee-dashboard/latest-payslip';
import { EmployeeRecentNotifications } from '~/blocks/employee-dashboard/recent-notifications';

export default function EmployeeDashboard() {
  return (
    <div className={style.root}>
      <WelcomeMessage />
      <EmployeeKpiCards />
      <div className={style.grid3}>
        <EmployeeAttendanceSummary />
        <EmployeeLeaveBalance />
        <LatestPayslip />
      </div>
      <EmployeeRecentNotifications />
    </div>
  );
}
