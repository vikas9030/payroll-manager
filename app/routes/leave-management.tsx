import style from './leave-management.module.css';
import { LeaveTypes } from '~/blocks/leave-management/leave-types';
import { LeaveBalances } from '~/blocks/leave-management/leave-balances';
import { LeaveRequests } from '~/blocks/leave-management/leave-requests';
import { LeaveLedger } from '~/blocks/leave-management/leave-ledger';
import { LeavePolicy } from '~/blocks/leave-management/leave-policy';

export default function LeaveManagement() {
  return (
    <div className={style.root}>
      <h1 className={style.pageTitle}>Leave Management</h1>
      <div className={style.section}><LeaveTypes /></div>
      <div className={style.section}><LeaveRequests /></div>
      <div className={style.section}><LeaveBalances /></div>
      <div className={style.grid2}>
        <LeaveLedger />
        <LeavePolicy />
      </div>
    </div>
  );
}
