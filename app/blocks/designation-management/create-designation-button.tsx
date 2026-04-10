import { Plus } from 'lucide-react';
import classnames from 'classnames';
import style from './create-designation-button.module.css';

export function CreateDesignationButton({ className, onClick }: { className?: string; onClick?: () => void }) {
  return <button className={classnames(style.root, className)} onClick={onClick}><Plus size={16} /> Add Designation</button>;
}
