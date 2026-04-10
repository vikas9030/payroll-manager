import { useState } from 'react';
import style from './department-management.module.css';
import { DepartmentsList } from '~/blocks/department-management/departments-list';
import { CreateDepartmentButton } from '~/blocks/department-management/create-department-button';
import { DepartmentForm } from '~/blocks/department-management/department-form';

export default function DepartmentManagement() {
  const [showForm, setShowForm] = useState(false);
  const [editDept, setEditDept] = useState<any>(null);
  return (
    <div className={style.root}>
      <div className={style.pageHeader}>
        <div><h1 className={style.title}>Departments</h1><p className={style.subtitle}>Manage company departments and assign heads.</p></div>
        <CreateDepartmentButton onClick={() => { setEditDept(null); setShowForm(true); }} />
      </div>
      <DepartmentsList onEdit={d => { setEditDept(d); setShowForm(true); }} />
      {showForm && <DepartmentForm dept={editDept} onClose={() => setShowForm(false)} />}
    </div>
  );
}
