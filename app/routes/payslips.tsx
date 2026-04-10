import { useState } from 'react';
import style from './payslips.module.css';
import { PayslipsFilters } from '~/blocks/payslips/payslips-filters';
import { PayslipsList } from '~/blocks/payslips/payslips-list';
import { PayslipView } from '~/blocks/payslips/payslip-view';
import { GeneratePayslipsButton } from '~/blocks/payslips/generate-payslips-button';

export default function Payslips() {
  const [viewPayslip, setViewPayslip] = useState<any>(null);
  return (
    <div className={style.root}>
      <div className={style.pageHeader}>
        <div><h1 className={style.title}>Payslips</h1><p className={style.subtitle}>Generate, view, and manage employee payslips.</p></div>
        <GeneratePayslipsButton />
      </div>
      <PayslipsFilters />
      {viewPayslip ? (
        <PayslipView payslip={viewPayslip} onClose={() => setViewPayslip(null)} />
      ) : (
        <PayslipsList onView={p => setViewPayslip(p)} />
      )}
    </div>
  );
}
