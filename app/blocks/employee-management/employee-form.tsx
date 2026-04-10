import { useState } from 'react';
import { X } from 'lucide-react';
import classnames from 'classnames';
import style from './employee-form.module.css';

const TABS = ['Personal', 'Employment', 'Salary', 'Bank & Tax', 'Documents'];

export interface EmployeeFormProps {
  className?: string;
  onClose: () => void;
  employee?: any;
}

export function EmployeeForm({ className, onClose, employee }: EmployeeFormProps) {
  const [tab, setTab] = useState(0);
  return (
    <div className={style.overlay} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={classnames(style.modal, className)}>
        <div className={style.header}>
          <h2 className={style.title}>{employee ? 'Edit Employee' : 'Add Employee'}</h2>
          <button className={style.closeBtn} onClick={onClose}><X size={20} /></button>
        </div>
        <div className={style.tabs}>
          {TABS.map((t, i) => <button key={t} className={classnames(style.tab, i === tab && style.tabActive)} onClick={() => setTab(i)}>{t}</button>)}
        </div>
        {tab === 0 && (
          <div className={style.grid2}>
            <div className={style.formGroup}><label className={style.label}>First Name</label><input className={style.input} placeholder="First Name" /></div>
            <div className={style.formGroup}><label className={style.label}>Last Name</label><input className={style.input} placeholder="Last Name" /></div>
            <div className={style.formGroup}><label className={style.label}>Email</label><input type="email" className={style.input} placeholder="employee@company.com" /></div>
            <div className={style.formGroup}><label className={style.label}>Phone</label><input className={style.input} placeholder="+91 98765 43210" /></div>
            <div className={style.formGroup}><label className={style.label}>Date of Birth</label><input type="date" className={style.input} /></div>
            <div className={style.formGroup}><label className={style.label}>Gender</label><select className={style.select}><option>Male</option><option>Female</option><option>Other</option></select></div>
            <div className={classnames(style.formGroup, style.full)}><label className={style.label}>Address</label><input className={style.input} placeholder="Street address" /></div>
            <div className={style.formGroup}><label className={style.label}>City</label><input className={style.input} placeholder="City" /></div>
            <div className={style.formGroup}><label className={style.label}>State</label><input className={style.input} placeholder="State" /></div>
          </div>
        )}
        {tab === 1 && (
          <div className={style.grid2}>
            <div className={style.formGroup}><label className={style.label}>Employee Code</label><input className={style.input} placeholder="EMP001" /></div>
            <div className={style.formGroup}><label className={style.label}>Joining Date</label><input type="date" className={style.input} /></div>
            <div className={style.formGroup}><label className={style.label}>Department</label><select className={style.select}><option>Engineering</option><option>Sales</option><option>HR &amp; Admin</option><option>Finance</option></select></div>
            <div className={style.formGroup}><label className={style.label}>Designation</label><select className={style.select}><option>Software Engineer</option><option>Senior Engineer</option><option>Manager</option></select></div>
            <div className={style.formGroup}><label className={style.label}>Employment Type</label><select className={style.select}><option>Full-time</option><option>Part-time</option><option>Contract</option></select></div>
            <div className={style.formGroup}><label className={style.label}>Work Type</label><select className={style.select}><option>On-site</option><option>Remote</option><option>Hybrid</option></select></div>
          </div>
        )}
        {tab === 2 && (
          <div className={style.grid2}>
            <div className={style.formGroup}><label className={style.label}>Monthly CTC</label><input type="number" className={style.input} placeholder="50000" /></div>
            <div className={style.formGroup}><label className={style.label}>Basic</label><input type="number" className={style.input} placeholder="25000" /></div>
            <div className={style.formGroup}><label className={style.label}>HRA</label><input type="number" className={style.input} placeholder="10000" /></div>
            <div className={style.formGroup}><label className={style.label}>Salary Template</label><select className={style.select}><option>Standard Template</option><option>Senior Template</option></select></div>
          </div>
        )}
        {tab === 3 && (
          <div className={style.grid2}>
            <div className={style.formGroup}><label className={style.label}>Bank Name</label><input className={style.input} placeholder="SBI" /></div>
            <div className={style.formGroup}><label className={style.label}>Account Number</label><input className={style.input} placeholder="XXXXXXXX" /></div>
            <div className={style.formGroup}><label className={style.label}>IFSC Code</label><input className={style.input} placeholder="SBIN0001234" /></div>
            <div className={style.formGroup}><label className={style.label}>PAN Number</label><input className={style.input} placeholder="ABCDE1234F" /></div>
          </div>
        )}
        {tab === 4 && (
          <div className={style.grid2}>
            <div className={classnames(style.formGroup, style.full)}><label className={style.label}>Offer Letter</label><input type="file" className={style.input} /></div>
            <div className={classnames(style.formGroup, style.full)}><label className={style.label}>ID Proof</label><input type="file" className={style.input} /></div>
          </div>
        )}
        <div className={style.actions}>
          <button className={classnames(style.btn, style.btnOutline)} onClick={onClose}>Cancel</button>
          <button className={classnames(style.btn, style.btnPrimary)}>{employee ? 'Save Changes' : 'Create Employee'}</button>
        </div>
      </div>
    </div>
  );
}
