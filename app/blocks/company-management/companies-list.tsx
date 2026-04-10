import { useState, useCallback } from 'react';
import { Pencil, Eye, Ban, CheckCircle, Trash2, Palette, KeyRound } from 'lucide-react';
import classnames from 'classnames';
import style from './companies-list.module.css';
import { getCompanies, toggleCompanyStatus, deleteCompany, formatPrice } from '~/data/company-store';
import type { Company } from '~/data/company-store';

interface CompaniesListProps {
  className?: string;
  onEdit?: (company: Company) => void;
  onView?: (company: Company) => void;
  onBranding?: (company: Company) => void;
  onResetPassword?: (company: Company) => void;
  revision?: number;
  filter?: string;
  search?: string;
}

const PAGE_SIZE = 10;

export function CompaniesList({ className, onEdit, onView, onBranding, onResetPassword, revision, filter, search }: CompaniesListProps) {
  const [localRev, setLocalRev] = useState(0);
  const [page, setPage] = useState(1);

  void revision;
  void localRev;

  const all = getCompanies();
  const filtered = all.filter(c => {
    const matchFilter = !filter || filter === 'all' || c.status === filter;
    const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const slice = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleToggle = useCallback((id: number) => {
    toggleCompanyStatus(id);
    setLocalRev(r => r + 1);
  }, []);

  const handleDelete = useCallback((id: number) => {
    if (!confirm('Remove this company? This cannot be undone.')) return;
    deleteCompany(id);
    setLocalRev(r => r + 1);
  }, []);

  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead>
            <tr>
              <th>Company Name</th>
              <th>Legal Name</th>
              <th>Plan</th>
              <th>Employees</th>
              <th>Revenue</th>
              <th>Member Since</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {slice.map(c => (
              <tr key={c.id}>
                <td className={style.companyName}>{c.name}</td>
                <td>{c.legalName}</td>
                <td>{c.plan}</td>
                <td>{c.employees}</td>
                <td>{formatPrice(c.monthlyRevenue)}/mo</td>
                <td>{c.since}</td>
                <td>
                  <span className={classnames(style.badge, style[c.status])}>
                    {c.status}
                  </span>
                </td>
                <td>
                  <div className={style.actionsCell}>
                    <button
                      className={classnames(style.actionBtn, style.viewBtn)}
                      onClick={() => onView?.(c)}
                      title="View"
                    >
                      <Eye size={14} /> View
                    </button>
                    <button
                      className={classnames(style.actionBtn, style.brandingBtn)}
                      onClick={() => onBranding?.(c)}
                      title="Branding"
                    >
                      <Palette size={14} /> Branding
                    </button>
                    <button
                      className={classnames(style.actionBtn, style.resetPwBtn)}
                      onClick={() => onResetPassword?.(c)}
                      title="Reset Password"
                    >
                      <KeyRound size={14} /> Reset PW
                    </button>
                    <button
                      className={classnames(style.actionBtn, style.editBtn)}
                      onClick={() => onEdit?.(c)}
                      title="Edit"
                    >
                      <Pencil size={14} /> Edit
                    </button>
                    <button
                      className={classnames(style.actionBtn, c.status === 'suspended' ? style.activateBtn : style.suspendBtn)}
                      onClick={() => handleToggle(c.id)}
                      title={c.status === 'suspended' ? 'Activate' : 'Suspend'}
                    >
                      {c.status === 'suspended' ? <CheckCircle size={14} /> : <Ban size={14} />}
                      {c.status === 'suspended' ? 'Activate' : 'Suspend'}
                    </button>
                    <button
                      className={classnames(style.actionBtn, style.deleteBtn)}
                      onClick={() => handleDelete(c.id)}
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {slice.length === 0 && (
              <tr><td colSpan={8} className={style.empty}>No companies match the current filter.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <div className={style.pagination}>
        <span>Showing {slice.length} of {total} companies</span>
        <div className={style.pageButtons}>
          <button className={style.pageBtn} disabled={safePage <= 1} onClick={() => setPage(p => p - 1)}>&#8249; Prev</button>
          <span className={style.pageInfo}>{safePage} / {totalPages}</span>
          <button className={style.pageBtn} disabled={safePage >= totalPages} onClick={() => setPage(p => p + 1)}>Next &#8250;</button>
        </div>
      </div>
    </div>
  );
}
