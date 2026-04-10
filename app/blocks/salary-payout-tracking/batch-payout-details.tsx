import classnames from 'classnames';
import style from './batch-payout-details.module.css';

const DETAILS = [
  { name: 'Arjun Sharma', amount: '67,738', bank: 'SBI XXXXXX4321', ref: 'UTR202506300001', date: 'Jun 30', status: 'completed' },
  { name: 'Priya Nair', amount: '54,750', bank: 'HDFC XXXXXX8765', ref: 'UTR202506300002', date: 'Jun 30', status: 'completed' },
  { name: 'Rahul Mehta', amount: '47,168', bank: 'ICICI XXXXXX3456', ref: '-', date: '-', status: 'failed' },
  { name: 'Anjali Desai', amount: '45,925', bank: 'Kotak XXXXXX7890', ref: 'UTR202506300004', date: 'Jun 30', status: 'completed' },
];

export function BatchPayoutDetails({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.title}>June 2025 Payout Details</div>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Employee</th><th>Amount</th><th>Bank Account</th><th>UTR/Ref</th><th>Date</th><th>Status</th></tr></thead>
          <tbody>
            {DETAILS.map(d => (
              <tr key={d.name}>
                <td style={{ fontWeight: 600 }}>{d.name}</td>
                <td>&#8377;{d.amount}</td>
                <td>{d.bank}</td>
                <td className={style.mono}>{d.ref}</td>
                <td>{d.date}</td>
                <td><span className={classnames(style.badge, style[d.status as keyof typeof style])}>{d.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
