import { UserPlus } from 'lucide-react';
import classnames from 'classnames';
import style from './create-user-button.module.css';

export function CreateUserButton({ className, onClick }: { className?: string; onClick?: () => void }) {
  return <button className={classnames(style.root, className)} onClick={onClick}><UserPlus size={16} /> Invite User</button>;
}
