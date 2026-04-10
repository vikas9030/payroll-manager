import { useState } from 'react';
import { Link } from 'react-router';
import { CheckCircle2 } from 'lucide-react';
import classnames from 'classnames';
import style from './confirmation-step.module.css';

export interface ConfirmationStepProps {
  className?: string;
  onBack: () => void;
}

export function ConfirmationStep({ className, onBack }: ConfirmationStepProps) {
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className={classnames(style.root, className)}>
        <div className={style.successBox}>
          <div className={style.successIcon}><CheckCircle2 size={36} /></div>
          <h2 className={style.successTitle}>Account Created!</h2>
          <p className={style.successMsg}>Your PayMaster account has been set up. Check your email to verify your account and get started.</p>
          <Link to="/login" className={style.loginLink}>Go to Login</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Confirm & Create Account</h2>
      <div className={style.summary}>
        <div className={style.row}><span className={style.key}>Company Name</span><span className={style.val}>TechCorp Solutions Pvt Ltd</span></div>
        <div className={style.row}><span className={style.key}>Admin Email</span><span className={style.val}>admin@techcorp.in</span></div>
        <div className={style.row}><span className={style.key}>Plan</span><span className={style.val}>Professional – ₹9,999/month</span></div>
        <div className={style.row}><span className={style.key}>Employees Limit</span><span className={style.val}>Up to 100</span></div>
        <hr className={style.divider} />
        <div className={style.row}><span className={style.key}>Total Due Today</span><span className={style.val}>₹9,999</span></div>
      </div>
      <label className={style.checkboxLabel}>
        <input type="checkbox" className={style.checkbox} checked={agreed} onChange={e => setAgreed(e.target.checked)} />
        I agree to the <a href="#" className={style.link}>Terms of Service</a> and <a href="#" className={style.link}>Privacy Policy</a>
      </label>
      <div className={style.actions}>
        <button className={classnames(style.btn, style.btnOutline)} onClick={onBack}>← Back</button>
        <button className={classnames(style.btn, style.btnPrimary)} disabled={!agreed} onClick={() => setSubmitted(true)}>Create Account & Pay</button>
      </div>
    </div>
  );
}
