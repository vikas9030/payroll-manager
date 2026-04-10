import { Link } from 'react-router';
import classnames from 'classnames';
import style from './forgot-password-link.module.css';

export interface ForgotPasswordLinkProps {
  className?: string;
}

export function ForgotPasswordLink({ className }: ForgotPasswordLinkProps) {
  return (
    <p className={classnames(style.root, className)}>
      <Link to="/forgot-password" className={style.link}>Forgot your password?</Link>
    </p>
  );
}
