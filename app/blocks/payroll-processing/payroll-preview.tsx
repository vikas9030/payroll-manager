import classnames from 'classnames';
import style from './payroll-preview.module.css';

const DATA = [
  { name: 'Arjun Sharma', days: 30, gross: '75,000', pf: '4,500', esi: '562', pt: '200', tds: '2,000', net: '67,738' },
  { name: 'Priya Nair', days: 30, gross: '60,000', pf: '3,600', esi: '450', pt: '200', tds: '1,000', net: '54,750' },
  { name: 'Rahul Mehta', days: 28, gross: '51,333', pf: '3,080', esi: '385', pt: '200', tds: '500', net: '47,168' },
  { name: 'Anjali Desai', days: 30, gross: '50,000', pf: '3,000', esi: '375', pt: '200', tds: '500', net: '45,925' },
  { name: 'Suresh Kumar', days: 25, gross: '41,667', pf: '2,500', esi: '312', pt: '200', tds: '0', net: '38,655' },
];

export function PayrollPreview({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.title}>Payroll Preview – June 2025</div>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Employee</th><th>Working Days</th><th>Gross</th><th>PF</th><th>ESI</th><th>PT</th><th>TDS</th><th>Net Salary</th></tr></thead>
          <tbody>
            {DATA.map(d => (
              <tr key={d.name}>
                <td style={{ fontWeight: 600 }}>{d.name}</td>
                <td>{d.days}</td>
                <td>&#8377;{d.gross}</td>
                <td>&#8377;{d.pf}</td>
                <td>&#8377;{d.esi}</td>
                <td>&#8377;{d.pt}</td>
                <td>&#8377;{d.tds}</td>
                <td className={style.total}>&#8377;{d.net}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
