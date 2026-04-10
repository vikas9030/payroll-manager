import classnames from 'classnames';
import style from './companies-list.module.css';

const COMPANIES = [
  { name: 'TechCorp Solutions', legal: 'TechCorp Solutions Pvt Ltd', plan: 'Professional', employees: 142, revenue: '₹9,999', status: 'active', since: 'Jan 2024' },
  { name: 'Sunrise Retail', legal: 'Sunrise Retail Ltd', plan: 'Starter', employees: 22, revenue: '₹4,999', status: 'active', since: 'Mar 2024' },
  { name: 'BuildCo Infra', legal: 'BuildCo Infrastructure Pvt Ltd', plan: 'Enterprise', employees: 387, revenue: '₹24,999', status: 'active', since: 'Jun 2023' },
  { name: 'QuickMart Foods', legal: 'QuickMart Foods LLP', plan: 'Starter', employees: 18, revenue: '₹0', status: 'trial', since: 'Jun 2025' },
  { name: 'DevStream Labs', legal: 'DevStream Labs Pvt Ltd', plan: 'Professional', employees: 67, revenue: '₹9,999', status: 'active', since: 'Oct 2024' },
  { name: 'Sharma & Co.', legal: 'Sharma & Co. LLP', plan: 'Starter', employees: 0, revenue: '₹0', status: 'inactive', since: 'Apr 2025' },
];

export function CompaniesList({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Company Name</th><th>Legal Name</th><th>Plan</th><th>Employees</th><th>Revenue</th><th>Member Since</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {COMPANIES.map(c => (
              <tr key={c.name}>
                <td style={{ fontWeight: 600 }}>{c.name}</td>
                <td>{c.legal}</td>
                <td>{c.plan}</td>
                <td>{c.employees}</td>
                <td>{c.revenue}/mo</td>
                <td>{c.since}</td>
                <td><span className={classnames(style.badge, style[c.status as keyof typeof style])}>{c.status}</span></td>
                <td><div className={style.actionsCell}>
                  <button className={style.actionBtn}>View</button>
                  <button className={style.actionBtn}>Edit</button>
                  <button className={style.actionBtn}>Suspend</button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={style.pagination}>
        <span>Showing 6 of 48 companies</span>
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          <button className={style.pageBtn}>‹ Prev</button>
          <button className={style.pageBtn}>Next ›</button>
        </div>
      </div>
    </div>
  );
}
