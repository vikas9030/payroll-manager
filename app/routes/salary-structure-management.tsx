import { useState } from 'react';
import style from './salary-structure-management.module.css';
import { SalaryTemplates } from '~/blocks/salary-structure-management/salary-templates';
import { CreateTemplateButton } from '~/blocks/salary-structure-management/create-template-button';
import { SalaryTemplateForm } from '~/blocks/salary-structure-management/salary-template-form';
import { EmployeeSalaryAssignment } from '~/blocks/salary-structure-management/employee-salary-assignment';
import { SalaryRevisionHistory } from '~/blocks/salary-structure-management/salary-revision-history';

export default function SalaryStructureManagement() {
  const [showForm, setShowForm] = useState(false);
  const [editTemplate, setEditTemplate] = useState<any>(null);
  return (
    <div className={style.root}>
      <div className={style.pageHeader}>
        <div><h1 className={style.title}>Salary Structures</h1><p className={style.subtitle}>Manage salary templates, components, and employee assignments.</p></div>
        <CreateTemplateButton onClick={() => { setEditTemplate(null); setShowForm(true); }} />
      </div>
      <div className={style.section}><SalaryTemplates onEdit={t => { setEditTemplate(t); setShowForm(true); }} /></div>
      <div className={style.section}><EmployeeSalaryAssignment /></div>
      <div className={style.section}><SalaryRevisionHistory /></div>
      {showForm && <SalaryTemplateForm template={editTemplate} onClose={() => setShowForm(false)} />}
    </div>
  );
}
