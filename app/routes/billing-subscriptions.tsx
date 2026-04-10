import style from './billing-subscriptions.module.css';
import { CurrentPlanCard } from '~/blocks/billing-subscriptions/current-plan-card';
import { UpgradePlanButton } from '~/blocks/billing-subscriptions/upgrade-plan-button';
import { RenewalInformation } from '~/blocks/billing-subscriptions/renewal-information';
import { UsageInformation } from '~/blocks/billing-subscriptions/usage-information';

export default function BillingSubscriptions() {
  return (
    <div className={style.root}>
      <h1 className={style.pageTitle}>Billing &amp; Subscriptions</h1>
      <CurrentPlanCard />
      <div className={style.upgradeRow}><UpgradePlanButton /></div>
      <div className={style.grid2} style={{ marginTop: 'var(--space-6)' }}>
        <RenewalInformation />
        <UsageInformation />
      </div>
    </div>
  );
}
