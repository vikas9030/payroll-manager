import { useState } from 'react';
import { X, Eye, EyeOff, CheckCircle } from 'lucide-react';
import classnames from 'classnames';
import style from './employee-form.module.css';
import { useAuth, useCurrentUser } from '~/hooks/use-auth';
import type { UserRole } from '~/data/mock-data';
import { getDepartments } from '~/data/department-store';

const TABS = ['Personal', 'Employment', 'Salary', 'Bank & Tax', 'Documents', 'Login Access'];

export interface EmployeeFormProps {
  className?: string;
  onClose: () => void;
  employee?: any;
}

function roleDashboard(role: UserRole): string {
  if (role === 'hr_manager') return '/hr/dashboard';
  if (role === 'accountant') return '/accountant/dashboard';
  return '/employee/dashboard';
}

export function EmployeeForm({ className, onClose, employee }: EmployeeFormProps) {
  const [tab, setTab] = useState(0);
  const { createUser } = useAuth();
  const currentUser = useCurrentUser();

  const allDepts = getDepartments();
  const visibleDepts = currentUser.role === 'hr_manager'
    ? allDepts.filter(d => currentUser.assignedDepartmentIds.includes(d.id))
    : allDepts;

  // Login Access fields
  const [loginEmail, setLoginEmail] = useState(employee?.email ?? '');
  const [loginRole, setLoginRole] = useState<UserRole>('employee');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginConfirm, setLoginConfirm] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [saved, setSaved] = useState(false);
  const [pwError, setPwError] = useState('');

  const handleSave = () => {
    setPwError('');
    if (!loginEmail) { setPwError('Email is required.'); return; }
    if (loginPassword.length < 6) { setPwError('Password must be at least 6 characters.'); return; }
    if (loginPassword !== loginConfirm) { setPwError('Passwords do not match.'); return; }

    createUser(
      {
        id: Date.now(),
        name: employee?.name ?? loginEmail.split('@')[0],
        email: loginEmail,
        role: loginRole,
        company: 'TechCorp Solutions Pvt Ltd',
        avatar: null,
        assignedDepartmentIds: [],
      },
      loginPassword
    );
    setSaved(true);
  };

  return (
    <div className={style.overlay} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={classnames(style.modal, className)}>
        <div className={style.header}>
          <h2 className={style.title}>{employee ? 'Edit Employee' : 'Add Employee'}</h2>
          <button className={style.closeBtn} onClick={onClose}><X size={20} /></button>
        </div>
        <div className={style.tabs}>
          {TABS.map((t, i) => (
            <button
              key={t}
              className={classnames(style.tab, i === tab && style.tabActive)}
              onClick={() => setTab(i)}
            >
              {t}
            </button>
          ))}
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
            <div className={style.formGroup}><label className={style.label}>Department</label><select className={style.select}>{visibleDepts.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}</select></div>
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
        {tab === 5 && (
          <div className={style.loginAccessPane}>
            <p className={style.loginAccessHint}>
              Set login credentials so this person can access the portal. The account is activated immediately.
            </p>
            {saved ? (
              <div className={style.savedBanner}>
                <CheckCircle size={18} />
                <span>Login credentials saved — they can sign in now.</span>
                <code className={style.savedEmail}>{loginEmail}</code>
              </div>
            ) : (
              <div className={style.grid2}>
                <div className={classnames(style.formGroup, style.full)}>
                  <label className={style.label}>Login Email</label>
                  <input
                    type="email"
                    className={style.input}
                    value={loginEmail}
                    onChange={e => setLoginEmail(e.target.value)}
                    placeholder="user@company.com"
                  />
                </div>
                <div className={classnames(style.formGroup, style.full)}>
                  <label className={style.label}>Role / Portal Access</label>
                  <select
                    className={style.select}
                    value={loginRole}
                    onChange={e => setLoginRole(e.target.value as UserRole)}
                  >
                    <option value="employee">Employee — Self-service portal</option>
                    <option value="hr_manager">HR Manager — HR panel</option>
                    <option value="accountant">Accountant — Finance panel</option>
                  </select>
                </div>
                <div className={style.formGroup}>
                  <label className={style.label}>Password</label>
                  <div className={style.inputWrap}>
                    <input
                      type={showPw ? 'text' : 'password'}
                      className={style.input}
                      value={loginPassword}
                      onChange={e => setLoginPassword(e.target.value)}
                      placeholder="Min 6 characters"
                    />
                    <button type="button" className={style.eyeBtn} onClick={() => setShowPw(p => !p)}>
                      {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>
                <div className={style.formGroup}>
                  <label className={style.label}>Confirm Password</label>
                  <div className={style.inputWrap}>
                    <input
                      type={showConfirm ? 'text' : 'password'}
                      className={style.input}
                      value={loginConfirm}
                      onChange={e => setLoginConfirm(e.target.value)}
                      placeholder="Repeat password"
                    />
                    <button type="button" className={style.eyeBtn} onClick={() => setShowConfirm(p => !p)}>
                      {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>
                {pwError && <div className={classnames(style.formGroup, style.full, style.errorMsg)}>{pwError}</div>}
                <div className={classnames(style.formGroup, style.full)}>
                  <button className={classnames(style.btn, style.btnPrimary)} type="button" onClick={handleSave}>
                    Save Login Credentials
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {tab !== 5 && (
          <div className={style.actions}>
            <button className={classnames(style.btn, style.btnOutline)} onClick={onClose}>Cancel</button>
            <button className={classnames(style.btn, style.btnPrimary)}>{employee ? 'Save Changes' : 'Create Employee'}</button>
          </div>
        )}
        {tab === 5 && saved && (
          <div className={style.actions}>
            <button className={classnames(style.btn, style.btnOutline)} onClick={onClose}>Close</button>
          </div>
        )}
      </div>
    </div>
  );
}
