import { Play } from 'lucide-react';
import classnames from 'classnames';
import style from './run-payroll-button.module.css';

export function RunPayrollButton({ className, onClick }: { className?: string; onClick?: () => void }) {
  return <button className={classnames(style.root, className)} onClick={onClick}><Play size={16} /> Run Payroll</button>;
}
