import style from './hr-dashboard.module.css';
import { HrKpiCards } from '~/blocks/hr-dashboard/hr-kpi-cards';
import { HrAttendanceOverview } from '~/blocks/hr-dashboard/hr-attendance-overview';
import { HrLeaveRequests } from '~/blocks/hr-dashboard/hr-leave-requests';
import { HrEmployeeSummary } from '~/blocks/hr-dashboard/hr-employee-summary';

export default function HrDashboard() {
  return (
    <div className={style.root}>
      <div className={style.pageHeader}>
        <h1 className={style.title}>HR Panel</h1>
        <p className={style.subtitle}>TechCorp Solutions Pvt Ltd – People & Workforce Overview</p>
      </div>
      <HrKpiCards />
      <div className={style.grid2}>
        <HrEmployeeSummary />
        <HrAttendanceOverview />
      </div>
      <HrLeaveRequests />
    </div>
  );
}
