import { Plus } from 'lucide-react';
import classnames from 'classnames';
import style from './create-plan-button.module.css';

export function CreatePlanButton({ className, onClick }: { className?: string; onClick?: () => void }) {
  return <button className={classnames(style.root, className)} onClick={onClick}><Plus size={16} /> Create Plan</button>;
}
