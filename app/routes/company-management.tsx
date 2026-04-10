import { useState, useCallback } from 'react';
import classnames from 'classnames';
import style from './company-management.module.css';
import { CompaniesList } from '~/blocks/company-management/companies-list';
import { CreateCompanyButton } from '~/blocks/company-management/create-company-button';
import { CompanyDetailsModal } from '~/blocks/company-management/company-details-modal';
import type { Company } from '~/data/company-store';

type ModalMode = 'create' | 'edit' | 'view';

export default function CompanyManagement() {
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>('create');
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [revision, setRevision] = useState(0);

  const openCreate = useCallback(() => {
    setSelectedCompany(null);
    setModalMode('create');
    setShowModal(true);
  }, []);

  const openEdit = useCallback((company: Company) => {
    setSelectedCompany(company);
    setModalMode('edit');
    setShowModal(true);
  }, []);

  const openView = useCallback((company: Company) => {
    setSelectedCompany(company);
    setModalMode('view');
    setShowModal(true);
  }, []);

  const handleClose = useCallback(() => {
    setShowModal(false);
    setSelectedCompany(null);
  }, []);

  const handleSaved = useCallback(() => {
    setRevision(r => r + 1);
  }, []);

  return (
    <div className={style.root}>
      <div className={style.pageHeader}>
        <div className={style.titleBlock}>
          <h1 className={style.title}>Company Management</h1>
          <p className={style.subtitle}>Manage all companies and tenants on the PayMaster platform.</p>
        </div>
        <CreateCompanyButton onClick={openCreate} />
      </div>
      <div className={style.filterRow}>
        <input
          className={style.search}
          placeholder="Search companies..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        {['all', 'active', 'trial', 'inactive', 'suspended'].map(f => (
          <button
            key={f}
            className={classnames(style.filterBtn, filter === f && style.filterBtnActive)}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
      <CompaniesList
        onEdit={openEdit}
        onView={openView}
        revision={revision}
        filter={filter}
        search={search}
      />
      {showModal && (
        <CompanyDetailsModal
          company={selectedCompany}
          mode={modalMode}
          onClose={handleClose}
          onSaved={handleSaved}
        />
      )}
    </div>
  );
}
