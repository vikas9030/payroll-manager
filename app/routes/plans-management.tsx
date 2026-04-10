import { useState, useCallback } from 'react';
import style from './plans-management.module.css';
import { PlansList } from '~/blocks/plans-management/plans-list';
import { CreatePlanButton } from '~/blocks/plans-management/create-plan-button';
import { PlanForm } from '~/blocks/plans-management/plan-form';
import type { Plan } from '~/data/plan-store';

export default function PlansManagement() {
  const [showForm, setShowForm] = useState(false);
  const [editPlan, setEditPlan] = useState<Plan | null>(null);
  const [revision, setRevision] = useState(0);

  const handleEdit = useCallback((plan: Plan) => {
    setEditPlan(plan);
    setShowForm(true);
  }, []);

  const handleCreate = useCallback(() => {
    setEditPlan(null);
    setShowForm(true);
  }, []);

  const handleSaved = useCallback(() => {
    setRevision(r => r + 1);
  }, []);

  const handleClose = useCallback(() => {
    setShowForm(false);
    setEditPlan(null);
  }, []);

  return (
    <div className={style.root}>
      <div className={style.pageHeader}>
        <div>
          <h1 className={style.title}>Plans Management</h1>
          <p className={style.subtitle}>Manage subscription plans available to companies.</p>
        </div>
        <CreatePlanButton onClick={handleCreate} />
      </div>
      <PlansList onEdit={handleEdit} revision={revision} />
      {showForm && (
        <PlanForm
          plan={editPlan}
          onClose={handleClose}
          onSaved={handleSaved}
        />
      )}
    </div>
  );
}
