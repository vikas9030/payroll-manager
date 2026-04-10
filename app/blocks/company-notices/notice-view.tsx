import classnames from 'classnames';
import style from './notice-view.module.css';

export function NoticeView({ className, notice, onBack }: { className?: string; notice?: any; onBack?: () => void }) {
  const n = notice || { title: 'Office will remain closed on July 4 (Independence Day)', date: 'Jun 28, 2025' };
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <div>
          <div className={style.title}>{n.title}</div>
          <div className={style.date}>{n.date}</div>
        </div>
        {onBack && <button className={style.backBtn} onClick={onBack}>&larr; Back</button>}
      </div>
      <div className={style.content}>
        <p>Dear Team,</p>
        <p style={{ marginTop: '1rem' }}>Please note that the office will remain closed on <strong>July 4, 2025 (Friday)</strong> on account of Independence Day. All employees are requested to plan their work accordingly.</p>
        <p style={{ marginTop: '1rem' }}>For any emergency, please reach out to your respective managers via email or phone.</p>
        <p style={{ marginTop: '1rem' }}>Regards,<br />HR Team</p>
      </div>
    </div>
  );
}
