import { useState } from 'react';
import { X, Eye, EyeOff, CheckCircle } from 'lucide-react';
import classnames from 'classnames';
import style from './user-form.module.css';
import { useAuth } from '~/hooks/use-auth';
import type { UserRole } from '~/data/mock-data';
import { getDepartments, assignDepartmentsToHr } from '~/data/department-store';

function roleDashboard(role: UserRole): string {
  if (role === 'hr_manager') return '/hr/dashboard';
  if (role === 'accountant') return '/accountant/dashboard';
  if (role === 'super_admin') return '/super-admin/dashboard';
  if (role === 'employee') return '/employee/dashboard';
  return '/company/dashboard';
}

export function UserForm({ className, onClose, user }: { className?: string; onClose: () => void; user?: any }) {
  const { createUser } = useAuth();
  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<UserRole>(user?.role ?? 'hr_manager');
  const [status, setStatus] = useState('active');
  const [assignedDeptIds, setAssignedDeptIds] = useState<number[]>([]);
  const allDepts = getDepartments();

  const toggleDept = (deptId: number) => {
    setAssignedDeptIds(prev =>
      prev.includes(deptId) ? prev.filter(id => id !== deptId) : [...prev, deptId]
    );
  };
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSubmit = () => {
    setError('');
    if (!name) { setError('Name is required.'); return; }
    if (!email) { setError('Email is required.'); return; }
    if (!user) {
      if (password.length < 6) { setError('Password must be at least 6 characters.'); return; }
      if (password !== confirm) { setError('Passwords do not match.'); return; }
    }
    const userId = Date.now();
    createUser(
      {
        id: userId,
        name,
        email,
        role,
        company: 'TechCorp Solutions Pvt Ltd',
        avatar: null,
        assignedDepartmentIds: role === 'hr_manager' ? assignedDeptIds : [],
      },
      password || 'demo1234'
    );
    if (role === 'hr_manager' && assignedDeptIds.length > 0) {
      assignDepartmentsToHr(userId, assignedDeptIds);
    }
    setSaved(true);
  };

  if (saved) {
    return (
      <div className={style.overlay} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
        <div className={classnames(style.modal, className)}>
          <div className={style.header}>
            <h2 className={style.title}>User Created</h2>
            <button className={style.closeBtn} onClick={onClose}><X size={20} /></button>
          </div>
          <div className={style.savedBanner}>
            <CheckCircle size={20} />
            <div>
              <div className={style.savedTitle}>{name} can now sign in</div>
              <div className={style.savedMeta}>
                <span>Email:</span> <code className={style.savedCode}>{email}</code>
              </div>
              <div className={style.savedMeta}>
                <span>Role:</span> <code className={style.savedCode}>{role.replace('_', ' ')}</code>
              </div>
              <div className={style.savedMeta}>
                <span>Portal:</span> <code className={style.savedCode}>{roleDashboard(role)}</code>
              </div>
            </div>
          </div>
          <div className={style.actions}>
            <button className={classnames(style.btn, style.btnOutline)} onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={style.overlay} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={classnames(style.modal, className)}>
        <div className={style.header}>
          <h2 className={style.title}>{user ? 'Edit User' : 'Create User'}</h2>
          <button className={style.closeBtn} onClick={onClose}><X size={20} /></button>
        </div>
        <div className={style.grid2}>
          <div className={classnames(style.formGroup, style.full)}>
            <label className={style.label}>Full Name</label>
            <input className={style.input} value={name} onChange={e => setName(e.target.value)} placeholder="Full Name" />
          </div>
          <div className={style.formGroup}>
            <label className={style.label}>Email</label>
            <input type="email" className={style.input} value={email} onChange={e => setEmail(e.target.value)} placeholder="user@company.com" />
          </div>
          <div className={style.formGroup}>
            <label className={style.label}>Phone</label>
            <input className={style.input} value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98765 43210" />
          </div>
          <div className={style.formGroup}>
            <label className={style.label}>Role</label>
            <select className={style.input} value={role} onChange={e => setRole(e.target.value as UserRole)}>
              <option value="hr_manager">HR Manager</option>
              <option value="accountant">Accountant</option>
              <option value="company_admin">Company Admin</option>
              <option value="employee">Employee</option>
            </select>
          </div>
          <div className={style.formGroup}>
            <label className={style.label}>Status</label>
            <select className={style.input} value={status} onChange={e => setStatus(e.target.value)}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          {role === 'hr_manager' && (
            <div className={classnames(style.formGroup, style.full)}>
              <label className={style.label}>Assigned Departments</label>
              <div className={style.deptList}>
                {allDepts.map(dept => (
                  <label key={dept.id} className={style.deptRow}>
                    <input
                      type="checkbox"
                      className={style.checkbox}
                      checked={assignedDeptIds.includes(dept.id)}
                      onChange={() => toggleDept(dept.id)}
                    />
                    <span>{dept.name}</span>
                  </label>
                ))}
              </div>
              <div className={style.deptHint}>HR Manager can only see and manage employees in assigned departments.</div>
            </div>
          )}
          <div className={classnames(style.formGroup, style.full, style.divider)} />
          <div className={style.formGroup}>
            <label className={style.label}>{user ? 'New Password' : 'Password'}</label>
            <div className={style.inputWrap}>
              <input
                type={showPw ? 'text' : 'password'}
                className={style.input}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder={user ? 'Leave blank to keep current' : 'Min 6 characters'}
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
                value={confirm}
                onChange={e => setConfirm(e.target.value)}
                placeholder="Repeat password"
              />
              <button type="button" className={style.eyeBtn} onClick={() => setShowConfirm(p => !p)}>
                {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>
          {error && <div className={classnames(style.formGroup, style.full, style.errorMsg)}>{error}</div>}
        </div>
        <div className={style.actions}>
          <button className={classnames(style.btn, style.btnOutline)} onClick={onClose}>Cancel</button>
          <button className={classnames(style.btn, style.btnPrimary)} onClick={handleSubmit}>
            {user ? 'Save Changes' : 'Create User'}
          </button>
        </div>
      </div>
    </div>
  );
}
