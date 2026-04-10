import { useState } from 'react';
import style from './company-settings.module.css';
import { SettingsTabs } from '~/blocks/company-settings/settings-tabs';
import { CompanyDetailsTab } from '~/blocks/company-settings/company-details-tab';
import { PayrollPolicyTab } from '~/blocks/company-settings/payroll-policy-tab';
import { LeavePolicyTab } from '~/blocks/company-settings/leave-policy-tab';
import { AttendancePolicyTab } from '~/blocks/company-settings/attendance-policy-tab';
import { BankDetailsTab } from '~/blocks/company-settings/bank-details-tab';
import { PayslipBrandingTab } from '~/blocks/company-settings/payslip-branding-tab';
import { TaxSettingsTab } from '~/blocks/company-settings/tax-settings-tab';
import { RazorpayConfigurationTab } from '~/blocks/company-settings/razorpay-configuration-tab';

export default function CompanySettings() {
  const [tab, setTab] = useState('Company Details');
  return (
    <div className={style.root}>
      <h1 className={style.pageTitle}>Company Settings</h1>
      <SettingsTabs active={tab} onSelect={setTab} />
      <div className={style.content}>
        {tab === 'Company Details' && <CompanyDetailsTab />}
        {tab === 'Payroll Policy' && <PayrollPolicyTab />}
        {tab === 'Leave Policy' && <LeavePolicyTab />}
        {tab === 'Attendance Policy' && <AttendancePolicyTab />}
        {tab === 'Bank Details' && <BankDetailsTab />}
        {tab === 'Payslip Branding' && <PayslipBrandingTab />}
        {tab === 'Tax Settings' && <TaxSettingsTab />}
        {tab === 'Razorpay Config' && <RazorpayConfigurationTab />}
      </div>
    </div>
  );
}
