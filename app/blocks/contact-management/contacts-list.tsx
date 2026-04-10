import classnames from 'classnames';
import style from './contacts-list.module.css';

const CONTACTS = [
  { name: 'Rajesh Gupta', company: 'TechCorp Solutions', designation: 'CFO', email: 'rajesh@techcorp.in', phone: '9876543220', type: 'Billing', status: 'active' },
  { name: 'Sunita Sharma', company: 'TechCorp Solutions', designation: 'HR Head', email: 'sunita@techcorp.in', phone: '9876543221', type: 'HR', status: 'active' },
  { name: 'Amit Patel', company: 'TechCorp Solutions', designation: 'CEO', email: 'amit@techcorp.in', phone: '9876543222', type: 'Primary', status: 'active' },
  { name: 'Meera Iyer', company: 'TechCorp Solutions', designation: 'Finance Manager', email: 'meera@techcorp.in', phone: '9876543223', type: 'Finance', status: 'active' },
];

export function ContactsList({ className, onView, onEdit }: { className?: string; onView?: (c: any) => void; onEdit?: (c: any) => void }) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Name</th><th>Company</th><th>Designation</th><th>Email</th><th>Phone</th><th>Type</th><th>Actions</th></tr></thead>
          <tbody>
            {CONTACTS.map(c => (
              <tr key={c.email}>
                <td style={{ fontWeight: 600 }}>{c.name}</td>
                <td>{c.company}</td>
                <td>{c.designation}</td>
                <td>{c.email}</td>
                <td>{c.phone}</td>
                <td><span className={style.type}>{c.type}</span></td>
                <td><div className={style.actionsCell}>
                  <button className={style.btn} onClick={() => onView?.(c)}>View</button>
                  <button className={style.btn} onClick={() => onEdit?.(c)}>Edit</button>
                  <button className={style.btn}>Delete</button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
