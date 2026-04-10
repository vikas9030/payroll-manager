import style from './login.module.css';
import { BrandingSection } from '~/blocks/login/branding-section';
import { LoginForm } from '~/blocks/login/login-form';
import { SignupLink } from '~/blocks/login/signup-link';

export default function Login() {
  return (
    <div className={style.root}>
      <BrandingSection />
      <div className={style.right}>
        <div className={style.formBox}>
          <LoginForm />
          <SignupLink />
        </div>
      </div>
    </div>
  );
}
