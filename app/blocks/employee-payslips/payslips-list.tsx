import classnames from 'classnames';
import style from './payslips-list.module.css';

const PAYSLIPS = [
  { month: 'June 2025', gross: '51,333', deductions: '4,165', net: '47,168' },
  { month: 'May 2025', gross: '55,000', deductions: '4,515', net: '50,485' },
  { month: 'April 2025', gross: '55,000', deductions: '4,515', net: '50,485' },
];

export function EmployeePayslipsList({ className, onView }: { className?: string; onView?: (p: any) => void }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Month</th><th>Gross Salary</th><th>Deductions</th><th>Net Salary</th><th>Actions</th></tr></thead>
          <tbody>
            {PAYSLIPS.map(p => (
              <tr key={p.month}>
                <td style={{ fontWeight: 600 }}>{p.month}</td>
                <td>&#8377;{p.gross}</td>
                <td>&#8377;{p.deductions}</td>
                <td style={{ fontWeight: 700, color: 'var(--color-success)' }}>&#8377;{p.net}</td>
                <td><div className={style.actionsCell}>
                  <button className={style.btn} onClick={() => onView?.(p)}>View</button>
                  <button className={style.btn}>PDF</button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
