import { useState } from 'react';
import classnames from 'classnames';
import style from './razorpay-configuration-tab.module.css';

export function RazorpayConfigurationTab({ className }: { className?: string }) {
  const [mode, setMode] = useState<'test' | 'live'>('test');
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.modeToggle}>
        <button className={classnames(style.modeBtn, mode === 'test' && style.modeBtnActive)} onClick={() => setMode('test')}>Test Mode</button>
        <button className={classnames(style.modeBtn, mode === 'live' && style.modeBtnActive)} onClick={() => setMode('live')}>Live Mode</button>
      </div>
      {mode === 'live' && <div className={style.warning}>&#9888; You are configuring Live mode keys. Payments will use real money.</div>}
      <div className={style.formGroup}><label className={style.label}>{mode === 'test' ? 'Test' : 'Live'} Key ID</label><input className={style.input} placeholder={`rzp_${mode}_XXXXXXXXXX`} /></div>
      <div className={style.formGroup}><label className={style.label}>{mode === 'test' ? 'Test' : 'Live'} Key Secret</label><input type="password" className={style.input} placeholder="Key Secret" /><div className={style.hint}>Never share your key secret. It will be stored encrypted.</div></div>
      <div className={style.formGroup}><label className={style.label}>Webhook Secret</label><input type="password" className={style.input} placeholder="Webhook Secret" /></div>
      <button className={style.btn}>Save Razorpay Config</button>
    </div>
  );
}
