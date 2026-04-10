import style from './salary-payout-tracking.module.css';
import { PayoutBatches } from '~/blocks/salary-payout-tracking/payout-batches';
import { BatchPayoutDetails } from '~/blocks/salary-payout-tracking/batch-payout-details';
import { FailedPayoutHandling } from '~/blocks/salary-payout-tracking/failed-payout-handling';
import { PayoutReport } from '~/blocks/salary-payout-tracking/payout-report';

export default function SalaryPayoutTracking() {
  return (
    <div className={style.root}>
      <h1 className={style.pageTitle}>Salary Payout Tracking</h1>
      <div className={style.section}><PayoutBatches /></div>
      <div className={style.section}><BatchPayoutDetails /></div>
      <div className={style.grid2}>
        <FailedPayoutHandling />
        <PayoutReport />
      </div>
    </div>
  );
}
