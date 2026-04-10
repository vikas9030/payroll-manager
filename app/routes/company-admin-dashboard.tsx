import style from './company-admin-dashboard.module.css';
import { CompanyKpiCards } from '~/blocks/company-admin-dashboard/company-kpi-cards';
import { EmployeeSummary } from '~/blocks/company-admin-dashboard/employee-summary';
import { PayrollStatus } from '~/blocks/company-admin-dashboard/payroll-status';
import { AttendanceOverview } from '~/blocks/company-admin-dashboard/attendance-overview';
import { LeaveRequests } from '~/blocks/company-admin-dashboard/leave-requests';
import { BillingSummary } from '~/blocks/company-admin-dashboard/billing-summary';

export default function CompanyAdminDashboard() {
  return (
    <div className={style.root}>
      <div className={style.pageHeader}>
        <h1 className={style.title}>Company Dashboard</h1>
        <p className={style.subtitle}>TechCorp Solutions Pvt Ltd – June 2025 Overview</p>
      </div>
      <CompanyKpiCards />
      <div className={style.grid3}>
        <EmployeeSummary />
        <PayrollStatus />
        <AttendanceOverview />
      </div>
      <div className={style.grid2}>
        <LeaveRequests />
        <BillingSummary />
      </div>
    </div>
  );
}
