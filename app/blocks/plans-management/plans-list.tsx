import { useState, useCallback } from 'react';
import { Pencil, Trash2, ToggleLeft, ToggleRight } from 'lucide-react';
import classnames from 'classnames';
import style from './plans-list.module.css';
import { getPlans, deletePlan, togglePlanStatus, formatPrice } from '~/data/plan-store';
import type { Plan } from '~/data/plan-store';

interface PlansListProps {
  className?: string;
  onEdit?: (plan: Plan) => void;
  /** Increment to trigger re-render after external store mutation */
  revision?: number;
}

export function PlansList({ className, onEdit, revision }: PlansListProps) {
  const [localRev, setLocalRev] = useState(0);
  const plans = getPlans();

  const handleToggle = useCallback((id: number) => {
    togglePlanStatus(id);
    setLocalRev(r => r + 1);
  }, []);

  const handleDelete = useCallback((id: number) => {
    if (!confirm('Delete this plan? This cannot be undone.')) return;
    deletePlan(id);
    setLocalRev(r => r + 1);
  }, []);

  // revision prop causes re-evaluation of getPlans() on every render
  void revision;
  void localRev;

  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead>
            <tr>
              <th>Plan Name</th>
              <th>Code</th>
              <th>Monthly</th>
              <th>Yearly</th>
              <th>Employee Limit</th>
              <th>Trial Days</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {plans.map(p => (
              <tr key={p.id}>
                <td className={style.planName}>{p.name}</td>
                <td className={style.code}>{p.code}</td>
                <td>{formatPrice(p.monthlyPrice)}</td>
                <td>{formatPrice(p.yearlyPrice)}</td>
                <td>{p.employeeLimit === 9999 ? 'Unlimited' : p.employeeLimit}</td>
                <td>{p.trialDays > 0 ? `${p.trialDays} days` : '—'}</td>
                <td>
                  <span className={classnames(style.badge, style[p.status])}>
                    {p.status}
                  </span>
                </td>
                <td>
                  <div className={style.actionsCell}>
                    <button
                      className={classnames(style.actionBtn, style.editBtn)}
                      onClick={() => onEdit?.(p)}
                      title="Edit"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      className={classnames(style.actionBtn, p.status === 'active' ? style.disableBtn : style.enableBtn)}
                      onClick={() => handleToggle(p.id)}
                      title={p.status === 'active' ? 'Disable' : 'Enable'}
                    >
                      {p.status === 'active' ? <ToggleRight size={14} /> : <ToggleLeft size={14} />}
                      {p.status === 'active' ? 'Disable' : 'Enable'}
                    </button>
                    <button
                      className={classnames(style.actionBtn, style.deleteBtn)}
                      onClick={() => handleDelete(p.id)}
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {plans.length === 0 && (
              <tr><td colSpan={8} className={style.empty}>No plans found. Create your first plan.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
