import { Plus } from 'lucide-react';
import classnames from 'classnames';
import style from './create-template-button.module.css';

export function CreateTemplateButton({ className, onClick }: { className?: string; onClick?: () => void }) {
  return <button className={classnames(style.root, className)} onClick={onClick}><Plus size={16} /> Create Template</button>;
}
