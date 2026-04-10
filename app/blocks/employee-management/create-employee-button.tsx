import { UserPlus } from 'lucide-react';
import classnames from 'classnames';
import style from './create-employee-button.module.css';

export function CreateEmployeeButton({ className, onClick }: { className?: string; onClick?: () => void }) {
  return <button className={classnames(style.root, className)} onClick={onClick}><UserPlus size={16} /> Add Employee</button>;
}
