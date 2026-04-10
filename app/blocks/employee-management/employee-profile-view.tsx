import { Mail, Phone, Calendar, Briefcase } from 'lucide-react';
import classnames from 'classnames';
import style from './employee-profile-view.module.css';

export interface EmployeeProfileViewProps {
  className?: string;
  employee?: any;
  onEdit?: () => void;
  onClose?: () => void;
}

export function EmployeeProfileView({ className, employee, onEdit, onClose }: EmployeeProfileViewProps) {
  const emp = employee || { id: 'EMP001', name: 'Arjun Sharma', dept: 'Engineering', designation: 'Senior Engineer', email: 'arjun@techcorp.in', phone: '9876543210', joined: 'Jan 15, 2022', status: 'active' };
  const initials = emp.name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2);
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <div className={style.avatar}>{initials}</div>
        <div className={style.info}>
          <div className={style.name}>{emp.name}</div>
          <div className={style.designation}>{emp.designation} &middot; {emp.dept}</div>
          <div className={style.meta}>
            <span className={style.metaItem}><Mail size={13} /> {emp.email}</span>
            <span className={style.metaItem}><Phone size={13} /> {emp.phone}</span>
            <span className={style.metaItem}><Calendar size={13} /> Joined {emp.joined}</span>
            <span className={style.metaItem}><Briefcase size={13} /> Full-time</span>
          </div>
        </div>
        <div className={style.actions}>
          <button className={classnames(style.btn, style.btnPrimary)} onClick={onEdit}>Edit Profile</button>
          <button className={classnames(style.btn, style.btnDanger)}>Deactivate</button>
          {onClose && <button className={style.btn} onClick={onClose}>Close</button>}
        </div>
      </div>
      <div className={style.section}>
        <div className={style.sectionTitle}>Employment Details</div>
        <div className={style.grid2}>
          <div><div className={style.fieldKey}>Employee Code</div><div className={style.fieldVal}>{emp.id}</div></div>
          <div><div className={style.fieldKey}>Department</div><div className={style.fieldVal}>{emp.dept}</div></div>
          <div><div className={style.fieldKey}>Designation</div><div className={style.fieldVal}>{emp.designation}</div></div>
          <div><div className={style.fieldKey}>Employment Type</div><div className={style.fieldVal}>Full-time</div></div>
        </div>
      </div>
      <div className={style.section}>
        <div className={style.sectionTitle}>Salary Details</div>
        <div className={style.grid2}>
          <div><div className={style.fieldKey}>Monthly CTC</div><div className={style.fieldVal}>&#8377;75,000</div></div>
          <div><div className={style.fieldKey}>Basic</div><div className={style.fieldVal}>&#8377;37,500</div></div>
          <div><div className={style.fieldKey}>HRA</div><div className={style.fieldVal}>&#8377;15,000</div></div>
          <div><div className={style.fieldKey}>Net Take-home</div><div className={style.fieldVal}>&#8377;68,420</div></div>
        </div>
      </div>
    </div>
  );
}
