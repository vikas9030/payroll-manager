import { Zap, Users, DollarSign, Shield, BarChart3 } from 'lucide-react';
import classnames from 'classnames';
import style from './branding-section.module.css';

export interface BrandingSectionProps {
  className?: string;
}

const FEATURES = [
  { icon: Users, title: 'Employee Management', sub: 'Complete lifecycle from onboarding to exit' },
  { icon: DollarSign, title: 'India-Compliant Payroll', sub: 'PF, ESI, TDS, PT with automated calculations' },
  { icon: BarChart3, title: 'Reports & Analytics', sub: 'Payroll, attendance, leave, and billing reports' },
  { icon: Shield, title: 'Secure & Audit-Ready', sub: 'Complete audit trails and role-based access' },
];

export function BrandingSection({ className }: BrandingSectionProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.logo}>
        <div className={style.logoIcon}><Zap size={24} color="white" /></div>
        <span className={style.logoText}>PayMaster</span>
      </div>
      <h1 className={style.tagline}>Smarter Payroll for Modern Indian Businesses</h1>
      <p className={style.description}>
        Manage employees, run payroll, track attendance, handle leaves, and automate billing — all in one powerful platform.
      </p>
      <div className={style.features}>
        {FEATURES.map(f => {
          const Icon = f.icon;
          return (
            <div key={f.title} className={style.featureItem}>
              <div className={style.featureIcon}><Icon size={18} color="white" /></div>
              <div className={style.featureText}>
                <div className={style.featureTitle}>{f.title}</div>
                <div className={style.featureSub}>{f.sub}</div>
              </div>
            </div>
          );
        })}
      </div>
      <div className={style.statsRow}>
        <div className={style.stat}><div className={style.statValue}>500+</div><div className={style.statLabel}>Companies</div></div>
        <div className={style.stat}><div className={style.statValue}>50K+</div><div className={style.statLabel}>Employees</div></div>
        <div className={style.stat}><div className={style.statValue}>99.9%</div><div className={style.statLabel}>Uptime</div></div>
      </div>
    </div>
  );
}
