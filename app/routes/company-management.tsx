import { useState } from 'react';
import style from './company-management.module.css';
import { CompaniesList } from '~/blocks/company-management/companies-list';
import { CreateCompanyButton } from '~/blocks/company-management/create-company-button';
import { CompanyDetailsModal } from '~/blocks/company-management/company-details-modal';
import classnames from 'classnames';

export default function CompanyManagement() {
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('all');
  return (
    <div className={style.root}>
      <div className={style.pageHeader}>
        <div className={style.titleBlock}>
          <h1 className={style.title}>Company Management</h1>
          <p className={style.subtitle}>Manage all companies and tenants on the PayMaster platform.</p>
        </div>
        <CreateCompanyButton onClick={() => setShowModal(true)} />
      </div>
      <div className={style.filterRow}>
        <input className={style.search} placeholder="Search companies..." />
        {['all','active','trial','inactive'].map(f => (
          <button key={f} className={classnames(style.filterBtn, filter === f && style.filterBtnActive)} onClick={() => setFilter(f)}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
      <CompaniesList />
      {showModal && <CompanyDetailsModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
