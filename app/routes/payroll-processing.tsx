import style from './payroll-processing.module.css';
import { PayrollMonthSelector } from '~/blocks/payroll-processing/payroll-month-selector';
import { PayrollStatus } from '~/blocks/payroll-processing/payroll-status';
import { PayrollPreview } from '~/blocks/payroll-processing/payroll-preview';
import { RunPayrollButton } from '~/blocks/payroll-processing/run-payroll-button';
import { ApprovePayrollButton } from '~/blocks/payroll-processing/approve-payroll-button';
import { FinalizePayrollButton } from '~/blocks/payroll-processing/finalize-payroll-button';
import { PayrollHistory } from '~/blocks/payroll-processing/payroll-history';

export default function PayrollProcessing() {
  return (
    <div className={style.root}>
      <div className={style.pageHeader}>
        <div><h1 className={style.title}>Payroll Processing</h1><p className={style.subtitle}>Run, review, approve, and finalize payroll for your company.</p></div>
      </div>
      <PayrollMonthSelector />
      <PayrollStatus />
      <div className={style.actionBar}>
        <RunPayrollButton />
        <ApprovePayrollButton />
        <FinalizePayrollButton />
      </div>
      <div className={style.section}><PayrollPreview /></div>
      <PayrollHistory />
    </div>
  );
}
