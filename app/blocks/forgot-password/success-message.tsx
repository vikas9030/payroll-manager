import { Link } from 'react-router';
import { CheckCircle2 } from 'lucide-react';
import classnames from 'classnames';
import style from './success-message.module.css';

export interface SuccessMessageProps {
  className?: string;
}

export function ForgotPasswordSuccessMessage({ className }: SuccessMessageProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.icon}><CheckCircle2 size={32} /></div>
      <h2 className={style.title}>Check your email</h2>
      <p className={style.msg}>We've sent a password reset link to your email address. Please check your inbox and follow the instructions.</p>
      <Link to="/login" className={style.link}>← Back to Login</Link>
    </div>
  );
}
