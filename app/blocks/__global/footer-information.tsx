import { Link } from 'react-router';
import { CircleDot } from 'lucide-react';
import classnames from 'classnames';
import style from './footer-information.module.css';

export interface FooterInformationProps {
  className?: string;
}

export function FooterInformation({ className }: FooterInformationProps) {
  const year = new Date().getFullYear();
  return (
    <footer className={classnames(style.root, className)}>
      <div className={style.inner}>
        <div className={style.left}>
          <span className={style.brand}>PayMaster</span>
          <span className={style.version}>v2.0.0</span>
          <span className={style.envBadge}>
            <CircleDot size={10} /> TEST MODE
          </span>
          <span>&copy; {year} PayMaster. All rights reserved.</span>
        </div>
        <div className={style.links}>
          <a href="#" className={style.link}>Documentation</a>
          <a href="#" className={style.link}>Support</a>
          <a href="#" className={style.link}>Privacy Policy</a>
          <a href="#" className={style.link}>Terms</a>
        </div>
      </div>
    </footer>
  );
}
