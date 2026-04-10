import { CheckCircle2 } from 'lucide-react';
import classnames from 'classnames';
import style from './approve-payroll-button.module.css';

export function ApprovePayrollButton({ className, onClick }: { className?: string; onClick?: () => void }) {
  return <button className={classnames(style.root, className)} onClick={onClick}><CheckCircle2 size={16} /> Approve Payroll</button>;
}
