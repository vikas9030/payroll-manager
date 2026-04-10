import { Check } from 'lucide-react';
import classnames from 'classnames';
import style from './progress-indicator.module.css';

export interface ProgressIndicatorProps {
  className?: string;
  currentStep: number;
  steps: string[];
}

export function ProgressIndicator({ className, currentStep, steps }: ProgressIndicatorProps) {
  return (
    <div className={classnames(style.root, className)}>
      {steps.map((step, i) => (
        <div key={step} className={style.step}>
          <div className={style.stepWrap}>
            <div className={classnames(style.circle, i < currentStep ? style.circleDone : i === currentStep ? style.circleActive : '')}>
              {i < currentStep ? <Check size={16} /> : i + 1}
            </div>
            <div className={classnames(style.label, i === currentStep ? style.labelActive : '')}>{step}</div>
          </div>
          {i < steps.length - 1 && <div className={classnames(style.line, i < currentStep ? style.lineDone : '')} />}
        </div>
      ))}
    </div>
  );
}
