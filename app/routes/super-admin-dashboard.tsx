import style from './super-admin-dashboard.module.css';
import { PlatformKpiCards } from '~/blocks/super-admin-dashboard/platform-kpi-cards';
import { CompaniesManagement } from '~/blocks/super-admin-dashboard/companies-management';
import { SubscriptionsOverview } from '~/blocks/super-admin-dashboard/subscriptions-overview';
import { PaymentMonitoring } from '~/blocks/super-admin-dashboard/payment-monitoring';
import { InvoiceMonitoring } from '~/blocks/super-admin-dashboard/invoice-monitoring';
import { PlatformSettingsEditor } from '~/blocks/super-admin-dashboard/platform-settings-editor';

export default function SuperAdminDashboard() {
  return (
    <div className={style.root}>
      <div className={style.pageHeader}>
        <h1 className={style.title}>Platform Dashboard</h1>
        <p className={style.subtitle}>Monitor all companies, subscriptions, payments, and platform health.</p>
      </div>
      <PlatformSettingsEditor />
      <PlatformKpiCards />
      <CompaniesManagement />
      <div className={style.grid2}>
        <SubscriptionsOverview />
        <PaymentMonitoring />
      </div>
      <InvoiceMonitoring />
    </div>
  );
}
