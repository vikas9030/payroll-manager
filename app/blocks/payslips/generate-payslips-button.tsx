import { FileText } from 'lucide-react';
import classnames from 'classnames';
import style from './generate-payslips-button.module.css';

export function GeneratePayslipsButton({ className, onClick }: { className?: string; onClick?: () => void }) {
  return <button className={classnames(style.root, className)} onClick={onClick}><FileText size={16} /> Generate Payslips</button>;
}
