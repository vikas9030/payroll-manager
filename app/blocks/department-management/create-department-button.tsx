import { Plus } from 'lucide-react';
import classnames from 'classnames';
import style from './create-department-button.module.css';

export function CreateDepartmentButton({ className, onClick }: { className?: string; onClick?: () => void }) {
  return <button className={classnames(style.root, className)} onClick={onClick}><Plus size={16} /> Add Department</button>;
}
