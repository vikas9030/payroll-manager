import { useState } from 'react';
import style from './company-signup.module.css';
import { ProgressIndicator } from '~/blocks/company-signup/progress-indicator';
import { CompanyDetailsStep } from '~/blocks/company-signup/company-details-step';
import { AdminCredentialsStep } from '~/blocks/company-signup/admin-credentials-step';
import { PlanSelectionStep } from '~/blocks/company-signup/plan-selection-step';
import { ConfirmationStep } from '~/blocks/company-signup/confirmation-step';

const STEPS = ['Company Details', 'Admin Setup', 'Select Plan', 'Confirm'];

export default function CompanySignup() {
  const [step, setStep] = useState(0);
  const next = () => setStep(s => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep(s => Math.max(s - 1, 0));

  return (
    <div className={style.root}>
      <div className={style.box}>
        <div className={style.heading}>
          <h1 className={style.title}>Create Your PayMaster Account</h1>
          <p className={style.sub}>Set up your company workspace in just a few steps</p>
        </div>
        <ProgressIndicator currentStep={step} steps={STEPS} />
        {step === 0 && <CompanyDetailsStep onNext={next} />}
        {step === 1 && <AdminCredentialsStep onNext={next} onBack={back} />}
        {step === 2 && <PlanSelectionStep onNext={next} onBack={back} />}
        {step === 3 && <ConfirmationStep onBack={back} />}
      </div>
    </div>
  );
}
