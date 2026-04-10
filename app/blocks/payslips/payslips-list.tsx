import { useState } from 'react';
import classnames from 'classnames';
import style from './payslips-list.module.css';

const PAYSLIPS = [
  { name: 'Arjun Sharma', month: 'June 2025', gross: '75,000', deductions: '7,262', net: '67,738', status: 'generated' },
  { name: 'Priya Nair', month: 'June 2025', gross: '60,000', deductions: '5,250', net: '54,750', status: 'generated' },
  { name: 'Rahul Mehta', month: 'June 2025', gross: '51,333', deductions: '4,165', net: '47,168', status: 'generated' },
  { name: 'Anjali Desai', month: 'June 2025', gross: '50,000', deductions: '4,075', net: '45,925', status: 'generated' },
  { name: 'Suresh Kumar', month: 'June 2025', gross: '41,667', deductions: '3,012', net: '38,655', status: 'generated' },
];

export function PayslipsList({ className, onView }: { className?: string; onView?: (p: any) => void }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Employee</th><th>Month</th><th>Gross</th><th>Deductions</th><th>Net Salary</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {PAYSLIPS.map(p => (
              <tr key={p.name}>
                <td style={{ fontWeight: 600 }}>{p.name}</td>
                <td>{p.month}</td>
                <td>&#8377;{p.gross}</td>
                <td>&#8377;{p.deductions}</td>
                <td style={{ fontWeight: 700, color: 'var(--color-success)' }}>&#8377;{p.net}</td>
                <td><span className={classnames(style.badge, style[p.status as keyof typeof style])}>{p.status}</span></td>
                <td><div className={style.actionsCell}>
                  <button className={style.btn} onClick={() => onView?.(p)}>View</button>
                  <button className={style.btn}>PDF</button>
                  <button className={style.btn}>Email</button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
