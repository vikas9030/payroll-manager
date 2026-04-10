import classnames from 'classnames';
import style from './analytics-charts.module.css';

export interface AnalyticsChartsProps {
  className?: string;
}

const PAYROLL_DATA = [
  { month: 'Jan', amount: 22.4, color: 'var(--color-primary)' },
  { month: 'Feb', amount: 21.8, color: 'var(--color-primary)' },
  { month: 'Mar', amount: 23.1, color: 'var(--color-primary)' },
  { month: 'Apr', amount: 22.9, color: 'var(--color-primary)' },
  { month: 'May', amount: 23.8, color: 'var(--color-primary)' },
  { month: 'Jun', amount: 24.6, color: 'var(--color-secondary)' },
];

const MAX_AMOUNT = 26;

const DEPT_DATA = [
  { label: 'Engineering', value: 58, percent: 40, color: 'var(--color-primary)' },
  { label: 'Sales', value: 32, percent: 22, color: 'var(--color-secondary)' },
  { label: 'HR & Admin', value: 18, percent: 13, color: 'var(--color-success)' },
  { label: 'Finance', value: 14, percent: 10, color: 'var(--color-warning)' },
  { label: 'Operations', value: 20, percent: 15, color: 'var(--color-info)' },
];

export function AnalyticsCharts({ className }: AnalyticsChartsProps) {
  return (
    <section className={classnames(style.root, className)}>
      <div className={style.card}>
        <div className={style.cardTitle}>Payroll Trend (₹ Lakhs)</div>
        <div className={style.barChart}>
          {PAYROLL_DATA.map(d => (
            <div key={d.month} className={style.barGroup}>
              <div className={style.barValue}>₹{d.amount}L</div>
              <div
                className={style.bar}
                style={{
                  height: `${(d.amount / MAX_AMOUNT) * 120}px`,
                  background: d.color,
                  opacity: d.month === 'Jun' ? 1 : 0.65,
                }}
              />
              <div className={style.barLabel}>{d.month}</div>
            </div>
          ))}
        </div>
      </div>
      <div className={style.card}>
        <div className={style.cardTitle}>Employees by Dept</div>
        <div className={style.pieContainer}>
          {DEPT_DATA.map(d => (
            <div key={d.label} className={style.pieItem}>
              <div className={style.pieDot} style={{ background: d.color }} />
              <div className={style.pieLabel}>{d.label}</div>
              <div className={style.pieBar}>
                <div className={style.pieBarFill} style={{ width: `${d.percent}%`, background: d.color }} />
              </div>
              <div className={style.pieValue}>{d.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
