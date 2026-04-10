import { Link } from 'react-router';
import classnames from 'classnames';
import style from './signup-link.module.css';

export interface SignupLinkProps {
  className?: string;
}

export function SignupLink({ className }: SignupLinkProps) {
  return (
    <p className={classnames(style.root, className)}>
      New to PayMaster?{' '}
      <Link to="/signup" className={style.link}>Create a company account</Link>
    </p>
  );
}
