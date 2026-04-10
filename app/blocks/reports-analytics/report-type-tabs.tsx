import { useState } from 'react';
import classnames from 'classnames';
import style from './report-type-tabs.module.css';

const TABS = ['Payroll Summary','Employee','Attendance','Leave','Payslips','Salary Register','Billing','Subscription','Payments','Payout','Tax / Compliance'];

export function ReportTypeTabs({ className, onSelect }: { className?: string; onSelect?: (tab: string) => void }) {
  const [active, setActive] = useState(TABS[0]);
  return (
    <div className={classnames(style.root, className)}>
      {TABS.map(t => <button key={t} className={classnames(style.tab, active === t && style.tabActive)} onClick={() => { setActive(t); onSelect?.(t); }}>{t}</button>)}
    </div>
  );
}
