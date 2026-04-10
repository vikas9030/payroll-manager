import style from './accountant-dashboard.module.css';
import { AccountantKpiCards } from '~/blocks/accountant-dashboard/accountant-kpi-cards';
import { AccountantPayrollStatus } from '~/blocks/accountant-dashboard/accountant-payroll-status';
import { AccountantPayoutSummary } from '~/blocks/accountant-dashboard/accountant-payout-summary';
import { AccountantInvoiceSummary } from '~/blocks/accountant-dashboard/accountant-invoice-summary';

export default function AccountantDashboard() {
  return (
    <div className={style.root}>
      <div className={style.pageHeader}>
        <h1 className={style.title}>Accountant Panel</h1>
        <p className={style.subtitle}>TechCorp Solutions Pvt Ltd – Finance & Payroll Overview</p>
      </div>
      <AccountantKpiCards />
      <div className={style.grid2}>
        <AccountantPayrollStatus />
        <AccountantPayoutSummary />
      </div>
      <AccountantInvoiceSummary />
    </div>
  );
}
