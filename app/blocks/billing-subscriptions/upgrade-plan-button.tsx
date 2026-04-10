import { TrendingUp } from 'lucide-react';
import classnames from 'classnames';
import style from './upgrade-plan-button.module.css';

export function UpgradePlanButton({ className }: { className?: string }) {
  return <button className={classnames(style.root, className)}><TrendingUp size={16} /> Upgrade Plan</button>;
}
