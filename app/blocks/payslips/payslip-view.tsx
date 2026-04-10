import { useRef } from 'react';
import { Download, Mail } from 'lucide-react';
import classnames from 'classnames';
import style from './payslip-view.module.css';
import { usePrintPdf } from '~/hooks/use-print-pdf';

export function PayslipView({ className, payslip, onClose }: { className?: string; payslip?: any; onClose?: () => void }) {
  const p = payslip || { name: 'Arjun Sharma', month: 'June 2025', gross: '75,000', deductions: '7,262', net: '67,738' };
  const payslipRef = useRef<HTMLDivElement>(null);
  const { printElement } = usePrintPdf();

  function handleDownload() {
    if (payslipRef.current) {
      printElement(payslipRef.current, `Payslip - ${p.name} - ${p.month}`);
    }
  }

  return (
    <div className={classnames(style.root, className)} ref={payslipRef}>
      <div className={style.header}>
        <div className={style.company}>
          <div className={style.companyName}>TechCorp Solutions Pvt Ltd</div>
          <div className={style.companyAddr}>Mumbai, Maharashtra 400001 | GST: 27AAAPL1234C1Z5</div>
        </div>
        <div>
          <div className={style.payslipLabel}>PAYSLIP</div>
          <div className={style.payslipMonth}>{p.month}</div>
        </div>
      </div>
      <div className={style.empInfo}>
        <div className={style.field}><div className={style.key}>Employee Name</div><div className={style.val}>{p.name}</div></div>
        <div className={style.field}><div className={style.key}>Employee ID</div><div className={style.val}>EMP001</div></div>
        <div className={style.field}><div className={style.key}>Department</div><div className={style.val}>Engineering</div></div>
        <div className={style.field}><div className={style.key}>Designation</div><div className={style.val}>Senior Engineer</div></div>
        <div className={style.field}><div className={style.key}>Working Days</div><div className={style.val}>30 / 30</div></div>
        <div className={style.field}><div className={style.key}>Bank Account</div><div className={style.val}>XXXXXX4321</div></div>
      </div>
      <div className={style.salarySection}>
        <div>
          <div className={style.sectionTitle}>Earnings</div>
          <div className={style.row}><span>Basic</span><span>&#8377;37,500</span></div>
          <div className={style.row}><span>HRA</span><span>&#8377;15,000</span></div>
          <div className={style.row}><span>Special Allowance</span><span>&#8377;11,250</span></div>
          <div className={style.row}><span>Medical Allowance</span><span>&#8377;3,750</span></div>
          <div className={style.row}><span>Bonus</span><span>&#8377;7,500</span></div>
          <div className={style.totalRow}><span>Gross Earnings</span><span>&#8377;{p.gross}</span></div>
        </div>
        <div>
          <div className={style.sectionTitle}>Deductions</div>
          <div className={style.row}><span>PF Employee</span><span>&#8377;4,500</span></div>
          <div className={style.row}><span>ESI Employee</span><span>&#8377;562</span></div>
          <div className={style.row}><span>Professional Tax</span><span>&#8377;200</span></div>
          <div className={style.row}><span>TDS</span><span>&#8377;2,000</span></div>
          <div className={style.totalRow}><span>Total Deductions</span><span>&#8377;{p.deductions}</span></div>
        </div>
      </div>
      <div className={style.netBox}>
        <div className={style.netLabel}>Net Salary (Take Home)</div>
        <div className={style.netAmount}>&#8377;{p.net}</div>
      </div>
      <div className={style.actions}>
        {onClose && <button className={classnames(style.btn, style.closeBtn)} onClick={onClose}>Close</button>}
        <button className={classnames(style.btn, style.btnOutline)}><Mail size={14} /> Email</button>
        <button className={classnames(style.btn, style.btnPrimary)} onClick={handleDownload}><Download size={14} /> Download PDF</button>
      </div>
    </div>
  );
}
