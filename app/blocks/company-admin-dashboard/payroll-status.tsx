import { Link } from 'react-router';
import { CheckCircle2 } from 'lucide-react';
import classnames from 'classnames';
import style from './payroll-status.module.css';

export function PayrollStatus({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Payroll Status</h2>
      <div className={style.statusBox}>
        <div className={style.statusIcon}><CheckCircle2 size={22} /></div>
        <div className={style.statusText}>
          <div className={style.statusLabel}>June 2025 – Processed</div>
          <div className={style.statusSub}>Finalized on Jun 28, 2025 by Arjun Sharma</div>
        </div>
      </div>
      <div className={style.infoRow}>
        <div className={style.infoItem}><div className={style.infoVal}>142</div><div className={style.infoKey}>Employees</div></div>
        <div className={style.infoItem}><div className={style.infoVal}>₹24.6L</div><div className={style.infoKey}>Total Payout</div></div>
        <div className={style.infoItem}><div className={style.infoVal}>₹1.8L</div><div className={style.infoKey}>PF & ESI</div></div>
        <div className={style.infoItem}><div className={style.infoVal}>₹22.8L</div><div className={style.infoKey}>Net Payroll</div></div>
      </div>
      <Link to="/company/payroll" className={style.link}>Run July Payroll →</Link>
    </div>
  );
}
