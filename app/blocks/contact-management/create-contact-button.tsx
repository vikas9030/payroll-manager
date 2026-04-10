import { Plus } from 'lucide-react';
import classnames from 'classnames';
import style from './create-contact-button.module.css';

export function CreateContactButton({ className, onClick }: { className?: string; onClick?: () => void }) {
  return <button className={classnames(style.root, className)} onClick={onClick}><Plus size={16} /> Add Contact</button>;
}
