import { useState } from 'react';
import { X } from 'lucide-react';
import classnames from 'classnames';
import style from './department-form.module.css';
import { getHrUsers, assignDepartmentsToHr, getHrDepartmentIds } from '~/data/department-store';

const TABS = ['Details', 'Assign HR'];

export function DepartmentForm({ className, onClose, dept }: { className?: string; onClose: () => void; dept?: any }) {
  const [tab, setTab] = useState(0);
  const hrUsers = getHrUsers();

  // Pre-select HRs already assigned to this department
  const initialAssigned = hrUsers
    .filter(hr => dept && getHrDepartmentIds(hr.id).includes(dept.id))
    .map(hr => hr.id);
  const [selectedHrIds, setSelectedHrIds] = useState<number[]>(initialAssigned);
  const [saved, setSaved] = useState(false);

  const toggleHr = (hrId: number) => {
    setSelectedHrIds(prev =>
      prev.includes(hrId) ? prev.filter(id => id !== hrId) : [...prev, hrId]
    );
  };

  const handleSaveAssignment = () => {
    if (!dept?.id) return;
    // For each HR user, update their dept list based on selection
    hrUsers.forEach(hr => {
      const currentIds = getHrDepartmentIds(hr.id);
      const shouldHave = selectedHrIds.includes(hr.id);
      const has = currentIds.includes(dept.id);
      if (shouldHave && !has) {
        assignDepartmentsToHr(hr.id, [...currentIds, dept.id]);
      } else if (!shouldHave && has) {
        assignDepartmentsToHr(hr.id, currentIds.filter(id => id !== dept.id));
      }
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className={style.overlay} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={classnames(style.modal, className)}>
        <div className={style.header}>
          <h2 className={style.title}>{dept ? 'Edit Department' : 'Add Department'}</h2>
          <button className={style.closeBtn} onClick={onClose}><X size={20} /></button>
        </div>

        <div className={style.tabs}>
          {TABS.map((t, i) => (
            <button
              key={t}
              className={classnames(style.tabBtn, i === tab && style.tabBtnActive)}
              onClick={() => setTab(i)}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === 0 && (
          <>
            <div className={style.formGroup}><label className={style.label}>Department Name</label><input className={style.input} defaultValue={dept?.name} placeholder="Engineering" /></div>
            <div className={style.formGroup}><label className={style.label}>Description</label><input className={style.input} defaultValue={dept?.description} placeholder="Department description" /></div>
            <div className={style.formGroup}><label className={style.label}>Department Head</label><select className={style.input}><option>Arjun Sharma</option><option>Priya Nair</option><option>Deepa Pillai</option></select></div>
            <div className={style.formGroup}><label className={style.label}>Status</label><select className={style.input}><option>active</option><option>inactive</option></select></div>
            <div className={style.actions}>
              <button className={classnames(style.btn, style.btnOutline)} onClick={onClose}>Cancel</button>
              <button className={classnames(style.btn, style.btnPrimary)}>{dept ? 'Save' : 'Create'}</button>
            </div>
          </>
        )}

        {tab === 1 && (
          <>
            <p className={style.assignHint}>
              Select HR Managers who can manage <strong>{dept?.name ?? 'this department'}</strong>. They will only see this department and its employees.
            </p>
            {hrUsers.length === 0 ? (
              <div className={style.emptyHr}>No HR users found. Create HR accounts first via User Management.</div>
            ) : (
              <div className={style.hrList}>
                {hrUsers.map(hr => (
                  <label key={hr.id} className={style.hrRow}>
                    <input
                      type="checkbox"
                      className={style.checkbox}
                      checked={selectedHrIds.includes(hr.id)}
                      onChange={() => toggleHr(hr.id)}
                    />
                    <div className={style.hrInfo}>
                      <div className={style.hrName}>{hr.name}</div>
                      <div className={style.hrEmail}>{hr.email}</div>
                    </div>
                  </label>
                ))}
              </div>
            )}
            {saved && <div className={style.savedMsg}>✓ HR assignment saved.</div>}
            <div className={style.actions}>
              <button className={classnames(style.btn, style.btnOutline)} onClick={onClose}>Close</button>
              {dept && (
                <button className={classnames(style.btn, style.btnPrimary)} onClick={handleSaveAssignment}>
                  Save Assignment
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
