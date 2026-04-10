import classnames from 'classnames';
import style from './report-data-table.module.css';

const DATA = [
  { name: 'Arjun Sharma', dept: 'Engineering', gross: '75,000', pf: '4,500', esi: '562', pt: '200', tds: '2,000', net: '67,738' },
  { name: 'Priya Nair', dept: 'HR', gross: '60,000', pf: '3,600', esi: '450', pt: '200', tds: '1,000', net: '54,750' },
  { name: 'Rahul Mehta', dept: 'Engineering', gross: '51,333', pf: '3,080', esi: '385', pt: '200', tds: '500', net: '47,168' },
  { name: 'Anjali Desai', dept: 'Finance', gross: '50,000', pf: '3,000', esi: '375', pt: '200', tds: '500', net: '45,925' },
  { name: 'Suresh Kumar', dept: 'Sales', gross: '41,667', pf: '2,500', esi: '312', pt: '200', tds: '0', net: '38,655' },
];

export function ReportDataTable({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Employee</th><th>Department</th><th>Gross</th><th>PF</th><th>ESI</th><th>PT</th><th>TDS</th><th>Net Salary</th></tr></thead>
          <tbody>
            {DATA.map(d => (
              <tr key={d.name}>
                <td style={{ fontWeight: 600 }}>{d.name}</td>
                <td>{d.dept}</td>
                <td>&#8377;{d.gross}</td>
                <td>&#8377;{d.pf}</td>
                <td>&#8377;{d.esi}</td>
                <td>&#8377;{d.pt}</td>
                <td>&#8377;{d.tds}</td>
                <td style={{ fontWeight: 700 }}>&#8377;{d.net}</td>
              </tr>
            ))}
            <tr className={style.total}><td>TOTAL</td><td>-</td><td>&#8377;2,78,000</td><td>&#8377;16,680</td><td>&#8377;2,084</td><td>&#8377;1,000</td><td>&#8377;4,000</td><td>&#8377;2,54,236</td></tr>
          </tbody>
        </table>
      </div>
      <div className={style.pagination}>
        <span>Showing 5 of 142 records</span>
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          <button className={style.pageBtn}>&lsaquo;</button>
          <button className={style.pageBtn}>&rsaquo;</button>
        </div>
      </div>
    </div>
  );
}
