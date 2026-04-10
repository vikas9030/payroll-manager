import { Building2 } from 'lucide-react';
import classnames from 'classnames';
import style from './avatar-section.module.css';

export function AvatarSection({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.avatar}>AS</div>
      <button className={style.uploadBtn}>Change Photo</button>
      <div className={style.name}>Arjun Sharma</div>
      <span className={style.role}>Company Admin</span>
      <div className={style.company}><Building2 size={13} /> TechCorp Solutions Pvt Ltd</div>
    </div>
  );
}
