import { Lock } from 'lucide-react';
import classnames from 'classnames';
import style from './finalize-payroll-button.module.css';

export function FinalizePayrollButton({ className, onClick }: { className?: string; onClick?: () => void }) {
  return <button className={classnames(style.root, className)} onClick={onClick}><Lock size={16} /> Finalize Payroll</button>;
}
