import classnames from 'classnames';
import style from './salary-templates.module.css';

const TEMPLATES = [
  { name: 'Standard Template', basic: '40%', hra: '20%', allowances: '15%', pf: '12%', esi: '0.75%', employees: 98 },
  { name: 'Senior Template', basic: '50%', hra: '20%', allowances: '10%', pf: '12%', esi: '0.75%', employees: 36 },
  { name: 'Management Template', basic: '60%', hra: '20%', allowances: '5%', pf: '12%', esi: '-', employees: 8 },
];

export function SalaryTemplates({ className, onEdit }: { className?: string; onEdit?: (t: any) => void }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.title}>Salary Templates</div>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Template Name</th><th>Basic %</th><th>HRA %</th><th>Allowances %</th><th>PF %</th><th>ESI %</th><th>Employees</th><th>Actions</th></tr></thead>
          <tbody>
            {TEMPLATES.map(t => (
              <tr key={t.name}>
                <td style={{ fontWeight: 600 }}>{t.name}</td>
                <td>{t.basic}</td>
                <td>{t.hra}</td>
                <td>{t.allowances}</td>
                <td>{t.pf}</td>
                <td>{t.esi}</td>
                <td>{t.employees}</td>
                <td><div className={style.actionsCell}><button className={style.btn} onClick={() => onEdit?.(t)}>Edit</button><button className={style.btn}>Delete</button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
