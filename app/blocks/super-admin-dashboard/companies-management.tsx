import { Plus } from 'lucide-react';
import classnames from 'classnames';
import style from './companies-management.module.css';

const COMPANIES = [
  { name: 'TechCorp Solutions', plan: 'Professional', employees: 142, revenue: '₹9,999', status: 'active', since: 'Jan 2024' },
  { name: 'Sunrise Retail', plan: 'Starter', employees: 22, revenue: '₹4,999', status: 'active', since: 'Mar 2024' },
  { name: 'BuildCo Infra', plan: 'Enterprise', employees: 387, revenue: '₹24,999', status: 'active', since: 'Jun 2023' },
  { name: 'QuickMart Foods', plan: 'Starter', employees: 18, revenue: '₹4,999', status: 'trial', since: 'Jun 2025' },
  { name: 'DevStream Labs', plan: 'Professional', employees: 67, revenue: '₹9,999', status: 'active', since: 'Oct 2024' },
  { name: 'Sharma & Co.', plan: 'Starter', employees: 0, revenue: '₹0', status: 'inactive', since: 'Apr 2025' },
];

export function CompaniesManagement({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <h2 className={style.title}>Companies</h2>
        <div className={style.searchRow}>
          <input className={style.search} placeholder="Search companies..." />
          <button className={style.addBtn}><Plus size={14} /> Add Company</button>
        </div>
      </div>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Company</th><th>Plan</th><th>Employees</th><th>Revenue</th><th>Since</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {COMPANIES.map(c => (
              <tr key={c.name}>
                <td style={{ fontWeight: 600 }}>{c.name}</td>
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
    </div>
  );
}
