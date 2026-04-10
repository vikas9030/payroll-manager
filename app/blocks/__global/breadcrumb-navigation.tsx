import { Link, useLocation } from 'react-router';
import { ChevronRight, Home } from 'lucide-react';
import classnames from 'classnames';
import style from './breadcrumb-navigation.module.css';
import { BREADCRUMB_MAP } from '~/data/mock-data';

export interface BreadcrumbNavigationProps {
  className?: string;
}

export function BreadcrumbNavigation({ className }: BreadcrumbNavigationProps) {
  const location = useLocation();
  const isLoginPage = ['/login', '/signup', '/forgot-password'].some(p => location.pathname.startsWith(p));
  if (isLoginPage) return null;

  const path = location.pathname.replace(/\/[^/]+$/, p => {
    // handle dynamic segments like /reset-password/:token
    return location.pathname.startsWith('/reset-password') ? '/reset-password' : p;
  });

  const crumbs = BREADCRUMB_MAP[location.pathname] ||
    BREADCRUMB_MAP[path] ||
    location.pathname.split('/').filter(Boolean).map(s => s.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()));

  return (
    <div className={classnames(style.root, className)}>
      <ol className={style.breadcrumbs}>
        <li className={style.breadcrumbItem}>
          <Link to="/" className={style.breadcrumbLink}><Home size={13} /></Link>
        </li>
        {crumbs.map((crumb, i) => (
          <li key={i} className={style.breadcrumbItem}>
            <span className={style.separator}><ChevronRight size={13} /></span>
            {i === crumbs.length - 1 ? (
              <span className={style.breadcrumbCurrent}>{crumb}</span>
            ) : (
              <span className={style.breadcrumbLink}>{crumb}</span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
