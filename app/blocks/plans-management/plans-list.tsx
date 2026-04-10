import { useState, useCallback, useEffect } from 'react';
import { Pencil, Trash2, ToggleLeft, ToggleRight, Loader } from 'lucide-react';
import classnames from 'classnames';
import style from './plans-list.module.css';
import { getPlans, deletePlan, togglePlanStatus, formatPrice } from '~/services/plan.service';
import type { DbPlan } from '~/services/plan.service';

interface PlansListProps {
  className?: string;
  onEdit?: (plan: DbPlan) => void;
  revision?: number;
}

export function PlansList({ className, onEdit, revision }: PlansListProps) {
  const [plans, setPlans] = useState<DbPlan[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPlans = useCallback(async () => {
    setLoading(true);
    try { const data = await getPlans(); setPlans(data); }
    catch (e) { console.error(e); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchPlans(); }, [fetchPlans, revision]);

  const handleToggle = useCallback(async (plan: DbPlan) => {
    try { await togglePlanStatus(plan.id, plan.status); fetchPlans(); }
    catch (e) { console.error(e); }
  }, [fetchPlans]);

  const handleDelete = useCallback(async (id: string) => {
    if (!confirm('Delete this plan? This cannot be undone.')) return;
    try { await deletePlan(id); fetchPlans(); }
    catch (e) { console.error(e); }
  }, [fetchPlans]);

  if (loading) {
    return <div className={classnames(style.root, className)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 160 }}><Loader size={24} /></div>;
  }

  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead>
            <tr><th>Plan Name</th><th>Code</th><th>Monthly</th><th>Yearly</th><th>Employee Limit</th><th>Trial Days</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {plans.map(p => (
              <tr key={p.id}>
                <td className={style.planName}>{p.name}</td>
                <td className={style.code}>{p.code}</td>
                <td>{formatPrice(p.monthly_price)}</td>
                <td>{formatPrice(p.yearly_price)}</td>
                <td>{p.employee_limit === 9999 ? 'Unlimited' : p.employee_limit}</td>
                <td>{p.trial_days > 0 ? `${p.trial_days} days` : '—'}</td>
                <td><span className={classnames(style.badge, style[p.status])}>{p.status}</span></td>
                <td>
                  <div className={style.actionsCell}>
                    <button className={classnames(style.actionBtn, style.editBtn)} onClick={() => onEdit?.(p)} title="Edit"><Pencil size={14} /></button>
                    <button className={classnames(style.actionBtn, p.status === 'active' ? style.disableBtn : style.enableBtn)} onClick={() => handleToggle(p)} title={p.status === 'active' ? 'Disable' : 'Enable'}>
                      {p.status === 'active' ? <ToggleRight size={14} /> : <ToggleLeft size={14} />}
                      {p.status === 'active' ? 'Disable' : 'Enable'}
                    </button>
                    <button className={classnames(style.actionBtn, style.deleteBtn)} onClick={() => handleDelete(p.id)} title="Delete"><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
            {plans.length === 0 && <tr><td colSpan={8} className={style.empty}>No plans found. Create your first plan.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
