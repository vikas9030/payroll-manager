import { useState } from 'react';
import style from './reset-password.module.css';
import { ResetPasswordForm } from '~/blocks/reset-password/reset-password-form';
import { ResetPasswordSuccess } from '~/blocks/reset-password/success-message';

export default function ResetPassword() {
  const [success, setSuccess] = useState(false);
  return (
    <div className={style.root}>
      <div className={style.box}>
        {success ? <ResetPasswordSuccess /> : <ResetPasswordForm onSuccess={() => setSuccess(true)} />}
      </div>
    </div>
  );
}
