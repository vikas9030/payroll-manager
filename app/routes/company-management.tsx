import { useState, useCallback } from 'react';
import classnames from 'classnames';
import { Copy, Check, X } from 'lucide-react';
import style from './company-management.module.css';
import { CompaniesList } from '~/blocks/company-management/companies-list';
import { CreateCompanyButton } from '~/blocks/company-management/create-company-button';
import { CompanyDetailsModal } from '~/blocks/company-management/company-details-modal';
import { CompanyBrandingModal } from '~/blocks/company-management/company-branding-modal';
import { ResetPasswordModal } from '~/blocks/company-management/reset-password-modal';
import type { Company } from '~/data/company-store';

type ModalMode = 'create' | 'edit' | 'view';

interface NewCredentials {
  companyName: string;
  email: string;
  password: string;
}

export default function CompanyManagement() {
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>('create');
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [revision, setRevision] = useState(0);
  const [newCreds, setNewCreds] = useState<NewCredentials | null>(null);
  const [copied, setCopied] = useState(false);
  const [brandingCompany, setBrandingCompany] = useState<Company | null>(null);
  const [resetPwCompany, setResetPwCompany] = useState<Company | null>(null);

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

  const openBranding = useCallback((company: Company) => {
    setBrandingCompany(company);
  }, []);

  const closeBranding = useCallback(() => {
    setBrandingCompany(null);
  }, []);

  const openResetPassword = useCallback((company: Company) => {
    setResetPwCompany(company);
  }, []);

  const closeResetPassword = useCallback(() => {
    setResetPwCompany(null);
  }, []);

  const handleCreated = useCallback((email: string, password: string, companyName: string) => {
    setNewCreds({ email, password, companyName });
    setCopied(false);
    setRevision(r => r + 1);
  }, []);

  const copyCredentials = () => {
    if (!newCreds) return;
    navigator.clipboard.writeText(`Email: ${newCreds.email}\nPassword: ${newCreds.password}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className={style.root}>
      <div className={style.pageHeader}>
        <div className={style.titleBlock}>
          <h1 className={style.title}>Company Management</h1>
          <p className={style.subtitle}>Manage all companies and tenants on the PayMaster platform.</p>
        </div>
        <CreateCompanyButton onClick={openCreate} />
      </div>

      {newCreds && (
        <div className={style.credsBanner}>
          <div className={style.credsBannerContent}>
            <div className={style.credsBannerTitle}>
              ✅ <strong>{newCreds.companyName}</strong> created — Company Admin credentials:
            </div>
            <div className={style.credsRow}>
              <span className={style.credsItem}><span className={style.credsKey}>Email:</span> {newCreds.email}</span>
              <span className={style.credsSep}>·</span>
              <span className={style.credsItem}><span className={style.credsKey}>Password:</span> <code className={style.credsCode}>{newCreds.password}</code></span>
            </div>
            <p className={style.credsBannerNote}>Share these credentials with the company admin. They can log in immediately and change their password.</p>
          </div>
          <div className={style.credsBannerActions}>
            <button className={style.copyBtn} onClick={copyCredentials}>
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
            <button className={style.dismissBtn} onClick={() => setNewCreds(null)}><X size={16} /></button>
          </div>
        </div>
      )}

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
        onBranding={openBranding}
        onResetPassword={openResetPassword}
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
          onCreated={handleCreated}
        />
      )}
      {brandingCompany && (
        <CompanyBrandingModal
          company={brandingCompany}
          onClose={closeBranding}
        />
      )}
      {resetPwCompany && (
        <ResetPasswordModal
          company={resetPwCompany}
          onClose={closeResetPassword}
        />
      )}
    </div>
  );
}
