import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { Eye, EyeOff, Zap } from 'lucide-react';
import classnames from 'classnames';
import style from './login-form.module.css';
import { useAuth } from '~/hooks/use-auth';
import type { UserRole } from '~/data/mock-data';

export interface LoginFormProps {
  className?: string;
}

const ROLE_PATHS: Record<UserRole, string> = {
  super_admin: '/super-admin/dashboard',
  company_admin: '/company/dashboard',
  hr_manager: '/hr/dashboard',
  accountant: '/accountant/dashboard',
  employee: '/employee/dashboard',
  payroll_officer: '/company/payroll',
  finance_manager: '/company/reports',
};

const DEMO_CREDENTIALS = [
  { label: 'Super Admin', email: 'super@paymaster.in', role: 'Platform owner' },
  { label: 'Company Admin', email: 'admin@techcorp.in', role: 'TechCorp admin' },
  { label: 'HR Manager', email: 'hr@techcorp.in', role: 'HR panel' },
  { label: 'Accountant', email: 'accountant@techcorp.in', role: 'Finance panel' },
  { label: 'Employee', email: 'employee@techcorp.in', role: 'Self-service' },
];

export function LoginForm({ className }: LoginFormProps) {
  const [showPw, setShowPw] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const fillDemo = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('demo1234');
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) { setError('Please enter email and password.'); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const resolvedUser = login(email, password);
      if (!resolvedUser) { setError('Invalid credentials. Please try again.'); return; }
      const path = ROLE_PATHS[resolvedUser.role] ?? '/company/dashboard';
      navigate(path);
    }, 800);
  };

  return (
    <form className={classnames(style.root, className)} onSubmit={handleSubmit}>
      <div className={style.demoPanel}>
        <div className={style.demoPanelHeader}>
          <Zap size={13} />
          <span>Demo logins — click to fill</span>
        </div>
        <div className={style.demoGrid}>
          {DEMO_CREDENTIALS.map(d => (
            <button
              key={d.email}
              type="button"
              className={classnames(style.demoBtn, email === d.email && style.demoBtnActive)}
              onClick={() => fillDemo(d.email)}
            >
              <span className={style.demoBtnLabel}>{d.label}</span>
              <span className={style.demoBtnRole}>{d.role}</span>
            </button>
          ))}
        </div>
      </div>
      <div>
        <h1 className={style.title}>Sign in to PayMaster</h1>
        <p className={style.subtitle}>Enter your credentials to access your workspace</p>
      </div>
      {error && <div className={classnames(style.alert, style.alertError)}>{error}</div>}
      <div className={style.formGroup}>
        <label className={style.label}>Email address</label>
        <input
          type="email"
          className={style.input}
          placeholder="you@company.com"
          value={email}
          onChange={e => setEmail(e.target.value)}
          autoComplete="email"
        />
      </div>
      <div className={style.formGroup}>
        <label className={style.label}>Password</label>
        <div className={style.inputWrap}>
          <input
            type={showPw ? 'text' : 'password'}
            className={style.input}
            placeholder="Enter your password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{ paddingRight: '40px' }}
            autoComplete="current-password"
          />
          <button type="button" className={style.toggleBtn} onClick={() => setShowPw(p => !p)}>
            {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      </div>
      <div className={style.row}>
        <label className={style.checkboxLabel}>
          <input type="checkbox" className={style.checkbox} checked={remember} onChange={e => setRemember(e.target.checked)} />
          Remember me
        </label>
        <Link to="/forgot-password" className={style.forgotLink}>Forgot password?</Link>
      </div>
      <button type="submit" className={style.submitBtn} disabled={loading}>
        {loading ? 'Signing in...' : 'Sign In'}
      </button>
    </form>
  );
}
