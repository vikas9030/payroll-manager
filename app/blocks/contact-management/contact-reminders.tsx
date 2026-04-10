import classnames from 'classnames';
import style from './contact-reminders.module.css';

const REMINDERS = [
  { date: 'Jul 10', text: 'Follow up on invoice payment' },
  { date: 'Jul 15', text: 'Send renewal reminder' },
];

export function ContactReminders({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.title}>Reminders</div>
      <div className={style.addRow}>
        <input type="date" className={style.input} />
        <input className={style.input} placeholder="Reminder text..." />
        <button className={style.btn}>Set Reminder</button>
      </div>
      <div className={style.list}>
        {REMINDERS.map((r, i) => (
          <div key={i} className={style.item}>
            <span className={style.date}>{r.date}</span>
            <span className={style.text}>{r.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
