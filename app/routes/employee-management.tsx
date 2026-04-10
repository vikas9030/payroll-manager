import { useState } from 'react';
import style from './employee-management.module.css';
import { EmployeeListHeader } from '~/blocks/employee-management/employee-list-header';
import { EmployeesTable } from '~/blocks/employee-management/employees-table';
import { CreateEmployeeButton } from '~/blocks/employee-management/create-employee-button';
import { EmployeeForm } from '~/blocks/employee-management/employee-form';
import { EmployeeProfileView } from '~/blocks/employee-management/employee-profile-view';

export default function EmployeeManagement() {
  const [showForm, setShowForm] = useState(false);
  const [editEmp, setEditEmp] = useState<any>(null);
  const [viewEmp, setViewEmp] = useState<any>(null);

  return (
    <div className={style.root}>
      <div className={style.topBar}>
        <EmployeeListHeader />
        <CreateEmployeeButton onClick={() => { setEditEmp(null); setShowForm(true); }} />
      </div>
      {viewEmp ? (
        <EmployeeProfileView
          employee={viewEmp}
          onEdit={() => { setEditEmp(viewEmp); setShowForm(true); }}
          onClose={() => setViewEmp(null)}
        />
      ) : (
        <EmployeesTable onView={e => setViewEmp(e)} onEdit={e => { setEditEmp(e); setShowForm(true); }} />
      )}
      {showForm && <EmployeeForm employee={editEmp} onClose={() => setShowForm(false)} />}
    </div>
  );
}
