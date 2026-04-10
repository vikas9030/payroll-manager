import { Plus } from 'lucide-react';
import classnames from 'classnames';
import style from './create-company-button.module.css';

export function CreateCompanyButton({ className, onClick }: { className?: string; onClick?: () => void }) {
  return <button className={classnames(style.root, className)} onClick={onClick}><Plus size={16} /> Create Company</button>;
}
