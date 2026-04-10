import { useState, useCallback } from 'react';
import { X, KeyRound, Eye, EyeOff, AlertTriangle, CheckCircle, Copy, Check, RefreshCw } from 'lucide-react';
import classnames from 'classnames';
import style from './reset-password-modal.module.css';
import type { Company } from '~/data/company-store';

interface Props {
  company: Company;
  onClose: () => void;
  className?: string;
}

const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789@#$!';

function generatePassword(): string {
  return Array.from({ length: 12 }, () => CHARS[Math.floor(Math.random() * CHARS.length)]).join('');
}

function getStrength(pw: string): 0 | 1 | 2 | 3 | 4 {
  if (!pw) return 0;
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score as 0 | 1 | 2 | 3 | 4;
}

const STRENGTH_LABELS = ['', 'Weak', 'Fair', 'Good', 'Strong'];

export function ResetPasswordModal({ company, onClose, className }: Props) {
  const [password, setPassword] = useState(() => generatePassword());
  const [showPw, setShowPw] = useState(false);
  const [done, setDone] = useState(false);
  const [copied, setCopied] = useState<'all' | 'pw' | null>(null);
  const [error, setError] = useState('');

  const strength = getStrength(password);

  const handleGenerate = useCallback(() => {
    setPassword(generatePassword());
    setError('');
  }, []);

  const handleReset = useCallback(() => {
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    // In a real app this would call an API. Here we simulate success.
    setDone(true);
  }, [password]);

  const copyText = useCallback((text: string, key: 'all' | 'pw') => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2200);
  }, []);

  const initials = company.name
    .split(' ')
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase();

  return (
    <div className={style.overlay} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={classnames(style.modal, className)}>

        {/* Header */}
        <div className={style.header}>
          <div className={style.headerLeft}>
            <div className={style.headerIcon}><KeyRound size={18} /></div>
            <div>
              <h2 className={style.title}>Reset Admin Password</h2>
              <p className={style.subtitle}>Set a new password for the company admin account</p>
            </div>
          </div>
          <button className={style.closeBtn} onClick={onClose} type="button"><X size={20} /></button>
        </div>

        {done ? (
          /* ---- Success State ---- */
          <div className={style.body}>
            <div className={style.successBanner}>
              <div className={style.successIcon}><CheckCircle size={28} /></div>
              <p className={style.successTitle}>Password Reset Successfully</p>
              <p className={style.successNote}>
                The new password has been set for <strong>{company.name}</strong> admin.
                Share the credentials below securely.
              </p>
              <div className={style.credsBox}>
                <div className={style.credsRow}>
                  <span className={style.credsKey}>Email</span>
                  <span className={style.credsVal}>{company.email}</span>
                </div>
                <div className={style.credsRow}>
                  <span className={style.credsKey}>Password</span>
                  <span className={style.credsVal}>{password}</span>
                  <button
                    className={style.copyRowBtn}
                    type="button"
                    onClick={() => copyText(password, 'pw')}
                  >
                    {copied === 'pw' ? <Check size={12} /> : <Copy size={12} />}
                    {copied === 'pw' ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ---- Form State ---- */
          <div className={style.body}>
            {/* Company badge */}
            <div className={style.companyBadge}>
              <div className={style.companyAvatar}>{initials}</div>
              <div className={style.companyInfo}>
                <p className={style.companyName}>{company.name}</p>
                <p className={style.companyEmail}>{company.email}</p>
              </div>
            </div>

            {/* Password field */}
            <div className={style.formGroup}>
              <label className={style.label}>
                New Password
                <button
                  type="button"
                  className={style.generateLink}
                  onClick={handleGenerate}
                >
                  <RefreshCw size={11} style={{ display: 'inline', marginRight: 3, verticalAlign: 'middle' }} />
                  Generate strong password
                </button>
              </label>
              <div className={style.inputWrap}>
                <input
                  className={classnames(style.input, error && style.error)}
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError(''); }}
                  placeholder="Enter new password"
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className={style.eyeBtn}
                  onClick={() => setShowPw(v => !v)}
                  tabIndex={-1}
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {error && <p className={style.errorMsg}>{error}</p>}

              {/* Strength bar */}
              {password.length > 0 && (
                <div className={style.strengthBar}>
                  <div className={style.strengthSegments}>
                    {([1, 2, 3, 4] as const).map(i => (
                      <div
                        key={i}
                        className={classnames(
                          style.strengthSeg,
                          strength >= i && style.active,
                          strength >= i && style[`s${strength}` as keyof typeof style],
                        )}
                      />
                    ))}
                  </div>
                  <span className={classnames(
                    style.strengthLabel,
                    strength > 0 && style[`s${strength}` as keyof typeof style],
                  )}>
                    {STRENGTH_LABELS[strength]}
                  </span>
                </div>
              )}
            </div>

            {/* Warning */}
            <div className={style.warningNote}>
              <AlertTriangle size={14} className={style.warningIcon} />
              <span>
                The current admin will be <strong>immediately logged out</strong> and must use this new password
                to log in. Share it securely — it will only be shown once.
              </span>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className={style.footer}>
          {done ? (
            <>
              <button
                type="button"
                className={classnames(style.btn, style.btnOutline)}
                onClick={() => copyText(`Email: ${company.email}\nPassword: ${password}`, 'all')}
              >
                {copied === 'all' ? <Check size={14} /> : <Copy size={14} />}
                {copied === 'all' ? 'Copied!' : 'Copy All'}
              </button>
              <button type="button" className={classnames(style.btn, style.btnOutline)} onClick={onClose}>
                Close
              </button>
            </>
          ) : (
            <>
              <button type="button" className={classnames(style.btn, style.btnOutline)} onClick={onClose}>Cancel</button>
              <button
                type="button"
                className={classnames(style.btn, style.btnWarning)}
                onClick={handleReset}
                disabled={!password}
              >
                <KeyRound size={14} /> Reset Password
              </button>
            </>
          )}
        </div>

      </div>
    </div>
  );
}
