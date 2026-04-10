import classnames from 'classnames';
import style from './salary-revision-history.module.css';

const HISTORY = [
  { date: 'Jun 1, 2025', name: 'Arjun Sharma', change: 'CTC revised from ₹65,000 to ₹75,000', by: 'Arjun Sharma' },
  { date: 'Apr 1, 2025', name: 'Priya Nair', change: 'Template changed to Senior Template', by: 'HR Manager' },
  { date: 'Jan 1, 2025', name: 'Rahul Mehta', change: 'CTC revised from ₹45,000 to ₹55,000', by: 'HR Manager' },
];

export function SalaryRevisionHistory({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Salary Revision History</h2>
      <div className={style.list}>
        {HISTORY.map((h, i) => (
          <div key={i} className={style.item}>
            <span className={style.date}>{h.date}</span>
            <span className={style.name}>{h.name}</span>
            <span className={style.change}>{h.change}</span>
            <span className={style.by}>by {h.by}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
