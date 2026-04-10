import { useState } from 'react';
import style from './employee-payslips.module.css';
import { PayslipMonthSelector } from '~/blocks/employee-payslips/month-selector';
import { EmployeePayslipsList } from '~/blocks/employee-payslips/payslips-list';
import { PayslipView } from '~/blocks/payslips/payslip-view';

export default function EmployeePayslips() {
  const [viewPayslip, setViewPayslip] = useState<any>(null);
  return (
    <div className={style.root}>
      <h1 className={style.pageTitle}>My Payslips</h1>
      <PayslipMonthSelector />
      {viewPayslip ? (
        <PayslipView payslip={viewPayslip} onClose={() => setViewPayslip(null)} />
      ) : (
        <EmployeePayslipsList onView={p => setViewPayslip(p)} />
      )}
    </div>
  );
}
