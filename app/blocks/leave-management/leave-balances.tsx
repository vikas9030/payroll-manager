import classnames from 'classnames';
import style from './leave-balances.module.css';

const DATA = [
  { name: 'Arjun Sharma', casual: '8/12', sick: '6/10', annual: '10/15', unpaid: '0' },
  { name: 'Priya Nair', casual: '5/12', sick: '10/10', annual: '12/15', unpaid: '2' },
  { name: 'Rahul Mehta', casual: '11/12', sick: '9/10', annual: '14/15', unpaid: '0' },
  { name: 'Anjali Desai', casual: '9/12', sick: '7/10', annual: '9/15', unpaid: '0' },
];

export function LeaveBalances({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.title}>Leave Balances</div>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Employee</th><th>Casual (used/total)</th><th>Sick (used/total)</th><th>Annual (used/total)</th><th>Unpaid</th></tr></thead>
          <tbody>
            {DATA.map(d => (
              <tr key={d.name}>
                <td style={{ fontWeight: 600 }}>{d.name}</td>
                <td>{d.casual}</td>
                <td>{d.sick}</td>
                <td>{d.annual}</td>
                <td>{d.unpaid}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
