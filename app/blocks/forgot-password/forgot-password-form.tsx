import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import classnames from 'classnames';
import style from './forgot-password-form.module.css';

export interface ForgotPasswordFormProps {
  className?: string;
  onSuccess: () => void;
}

export function ForgotPasswordForm({ className, onSuccess }: ForgotPasswordFormProps) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); onSuccess(); }, 1000);
  };

  return (
    <form className={classnames(style.root, className)} onSubmit={handleSubmit}>
      <div>
        <h1 className={style.title}>Forgot Password?</h1>
        <p className={style.subtitle}>Enter your email address and we'll send you a password reset link.</p>
      </div>
      <div className={style.formGroup}>
        <label className={style.label}>Email address</label>
        <input type="email" className={style.input} placeholder="you@company.com" value={email} onChange={e => setEmail(e.target.value)} required />
      </div>
      <button type="submit" className={style.submitBtn} disabled={loading}>
        {loading ? 'Sending...' : 'Send Reset Link'}
      </button>
      <Link to="/login" className={style.backLink}><ArrowLeft size={14} /> Back to login</Link>
    </form>
  );
}
