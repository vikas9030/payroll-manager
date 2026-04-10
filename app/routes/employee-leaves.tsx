import { useState } from 'react';
import style from './employee-leaves.module.css';
import { LeaveBalanceCards } from '~/blocks/employee-leaves/leave-balance-cards';
import { EmployeeApplyLeaveButton } from '~/blocks/employee-leaves/apply-leave-button';
import { ApplyLeaveForm } from '~/blocks/employee-leaves/apply-leave-form';
import { EmployeeLeaveRequests } from '~/blocks/employee-leaves/leave-requests';
import { EmployeeLeaveHistory } from '~/blocks/employee-leaves/leave-history';

export default function EmployeeLeaves() {
  const [showForm, setShowForm] = useState(false);
  return (
    <div className={style.root}>
      <div className={style.pageHeader}>
        <h1 className={style.title}>My Leaves</h1>
        <EmployeeApplyLeaveButton onClick={() => setShowForm(true)} />
      </div>
      <LeaveBalanceCards />
      <div className={style.section}><EmployeeLeaveRequests /></div>
      <EmployeeLeaveHistory />
      {showForm && <ApplyLeaveForm onClose={() => setShowForm(false)} />}
    </div>
  );
}
