import { useState } from 'react';
import style from './designation-management.module.css';
import { DesignationsList } from '~/blocks/designation-management/designations-list';
import { CreateDesignationButton } from '~/blocks/designation-management/create-designation-button';
import { DesignationForm } from '~/blocks/designation-management/designation-form';

export default function DesignationManagement() {
  const [showForm, setShowForm] = useState(false);
  const [editDesig, setEditDesig] = useState<any>(null);
  return (
    <div className={style.root}>
      <div className={style.pageHeader}>
        <div><h1 className={style.title}>Designations</h1><p className={style.subtitle}>Manage job titles and designations.</p></div>
        <CreateDesignationButton onClick={() => { setEditDesig(null); setShowForm(true); }} />
      </div>
      <DesignationsList onEdit={d => { setEditDesig(d); setShowForm(true); }} />
      {showForm && <DesignationForm designation={editDesig} onClose={() => setShowForm(false)} />}
    </div>
  );
}
