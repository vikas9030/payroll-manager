import { useState } from 'react';
import style from './forgot-password.module.css';
import { ForgotPasswordForm } from '~/blocks/forgot-password/forgot-password-form';
import { ForgotPasswordSuccessMessage } from '~/blocks/forgot-password/success-message';

export default function ForgotPassword() {
  const [success, setSuccess] = useState(false);
  return (
    <div className={style.root}>
      <div className={style.box}>
        {success ? <ForgotPasswordSuccessMessage /> : <ForgotPasswordForm onSuccess={() => setSuccess(true)} />}
      </div>
    </div>
  );
}
