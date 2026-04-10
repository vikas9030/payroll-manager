import classnames from 'classnames';
import style from './settings-tabs.module.css';

const TABS = ['Company Details','Payroll Policy','Leave Policy','Attendance Policy','Bank Details','Payslip Branding','Tax Settings','Razorpay Config'];

export function SettingsTabs({ className, active, onSelect }: { className?: string; active: string; onSelect: (tab: string) => void }) {
  return (
    <div className={classnames(style.root, className)}>
      {TABS.map(t => <button key={t} className={classnames(style.tab, active === t && style.tabActive)} onClick={() => onSelect(t)}>{t}</button>)}
    </div>
  );
}
