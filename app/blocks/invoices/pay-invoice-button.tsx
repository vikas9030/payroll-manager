import { CreditCard } from 'lucide-react';
import classnames from 'classnames';
import style from './pay-invoice-button.module.css';

export function PayInvoiceButton({ className }: { className?: string }) {
  return <button className={classnames(style.root, className)}><CreditCard size={16} /> Pay via Razorpay</button>;
}
