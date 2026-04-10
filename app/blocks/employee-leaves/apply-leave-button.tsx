import { Plus } from 'lucide-react';
import classnames from 'classnames';
import style from './apply-leave-button.module.css';

export function EmployeeApplyLeaveButton({ className, onClick }: { className?: string; onClick?: () => void }) {
  return <button className={classnames(style.root, className)} onClick={onClick}><Plus size={16} /> Apply for Leave</button>;
}
