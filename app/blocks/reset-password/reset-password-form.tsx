import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import classnames from 'classnames';
import style from './reset-password-form.module.css';

export interface ResetPasswordFormProps {
  className?: string;
  onSuccess: () => void;
}

function getStrength(pw: string): { percent: number; label: string; color: string } {
  if (pw.length === 0) return { percent: 0, label: '', color: '' };
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const map = [
    { percent: 25, label: 'Weak', color: 'var(--color-danger)' },
    { percent: 50, label: 'Fair', color: 'var(--color-warning)' },
    { percent: 75, label: 'Good', color: 'var(--color-info)' },
    { percent: 100, label: 'Strong', color: 'var(--color-success)' },
  ];
  return map[score - 1] || { percent: 10, label: 'Too short', color: 'var(--color-danger)' };
}

export function ResetPasswordForm({ className, onSuccess }: ResetPasswordFormProps) {
  const [pw, setPw] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const strength = getStrength(pw);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pw !== confirm || pw.length < 6) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); onSuccess(); }, 800);
  };

  return (
    <form className={classnames(style.root, className)} onSubmit={handleSubmit}>
      <div>
        <h1 className={style.title}>Reset Password</h1>
        <p className={style.subtitle}>Create a strong new password for your account.</p>
      </div>
      <div className={style.formGroup}>
        <label className={style.label}>New Password</label>
        <div className={style.inputWrap}>
          <input type={showPw ? 'text' : 'password'} className={style.input} placeholder="Min 8 characters" value={pw} onChange={e => setPw(e.target.value)} required minLength={6} />
          <button type="button" className={style.toggleBtn} onClick={() => setShowPw(p => !p)}>{showPw ? <EyeOff size={16} /> : <Eye size={16} />}</button>
        </div>
        {pw && (
          <>
            <div className={style.strengthBar}><div className={style.strengthFill} style={{ width: `${strength.percent}%`, background: strength.color }} /></div>
            <div className={style.strengthText} style={{ color: strength.color }}>{strength.label}</div>
          </>
        )}
      </div>
      <div className={style.formGroup}>
        <label className={style.label}>Confirm Password</label>
        <input type="password" className={style.input} placeholder="Re-enter password" value={confirm} onChange={e => setConfirm(e.target.value)} required />
      </div>
      <button type="submit" className={style.submitBtn} disabled={loading}>{loading ? 'Resetting...' : 'Reset Password'}</button>
    </form>
  );
}
