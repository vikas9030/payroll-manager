import { useState } from 'react';
import style from './plans-management.module.css';
import { PlansList } from '~/blocks/plans-management/plans-list';
import { CreatePlanButton } from '~/blocks/plans-management/create-plan-button';
import { PlanForm } from '~/blocks/plans-management/plan-form';

export default function PlansManagement() {
  const [showForm, setShowForm] = useState(false);
  const [editPlan, setEditPlan] = useState<any>(null);
  return (
    <div className={style.root}>
      <div className={style.pageHeader}>
        <div>
          <h1 className={style.title}>Plans Management</h1>
          <p className={style.subtitle}>Manage subscription plans available to companies.</p>
        </div>
        <CreatePlanButton onClick={() => { setEditPlan(null); setShowForm(true); }} />
      </div>
      <PlansList onEdit={p => { setEditPlan(p); setShowForm(true); }} />
      {showForm && <PlanForm plan={editPlan} onClose={() => setShowForm(false)} />}
    </div>
  );
}
