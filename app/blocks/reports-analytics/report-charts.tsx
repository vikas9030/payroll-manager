import classnames from 'classnames';
import style from './report-charts.module.css';

const DATA = [
  { month: 'Jan', val: 22.4 }, { month: 'Feb', val: 21.8 }, { month: 'Mar', val: 23.1 },
  { month: 'Apr', val: 22.9 }, { month: 'May', val: 23.8 }, { month: 'Jun', val: 24.6 },
];
const MAX = 26;

export function ReportCharts({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.title}>Payroll Trend (&#8377; Lakhs)</div>
      <div className={style.barChart}>
        {DATA.map((d, i) => (
          <div key={d.month} className={style.barGroup}>
            <div className={style.barValue}>&#8377;{d.val}L</div>
            <div className={style.bar} style={{ height: `${(d.val / MAX) * 120}px`, background: i === DATA.length - 1 ? 'var(--color-primary)' : 'rgba(37,99,235,0.4)' }} />
            <div className={style.barLabel}>{d.month}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
