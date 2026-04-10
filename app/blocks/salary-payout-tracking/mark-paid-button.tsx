import { Check } from 'lucide-react';
import classnames from 'classnames';
import style from './mark-paid-button.module.css';

export function MarkPaidButton({ className, onClick }: { className?: string; onClick?: () => void }) {
  return <button className={classnames(style.root, className)} onClick={onClick}><Check size={16} /> Mark as Paid</button>;
}
