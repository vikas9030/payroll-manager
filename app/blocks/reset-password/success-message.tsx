import { Link } from 'react-router';
import { CheckCircle2 } from 'lucide-react';
import classnames from 'classnames';
import style from './success-message.module.css';

export interface ResetPasswordSuccessProps {
  className?: string;
}

export function ResetPasswordSuccess({ className }: ResetPasswordSuccessProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.icon}><CheckCircle2 size={32} /></div>
      <h2 className={style.title}>Password Reset!</h2>
      <p className={style.msg}>Your password has been reset successfully. You can now sign in with your new password.</p>
      <Link to="/login" className={style.link}>Go to Login</Link>
    </div>
  );
}
