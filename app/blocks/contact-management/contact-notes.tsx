import classnames from 'classnames';
import style from './contact-notes.module.css';

const NOTES = [
  { text: 'Discussed renewal plan details. Interested in upgrading to Enterprise.', by: 'Arjun Sharma', time: '2h ago' },
  { text: 'Invoice sent via email. Payment expected by Jul 15.', by: 'Finance Team', time: '1d ago' },
];

export function ContactNotes({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.title}>Notes</div>
      <div className={style.addRow}>
        <input className={style.input} placeholder="Add a note..." />
        <button className={style.btn}>Add Note</button>
      </div>
      <div className={style.list}>
        {NOTES.map((n, i) => (
          <div key={i} className={style.note}>
            {n.text}
            <div className={style.noteMeta}>By {n.by} &middot; {n.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
