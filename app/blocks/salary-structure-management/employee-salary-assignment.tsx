import classnames from 'classnames';
import style from './employee-salary-assignment.module.css';

const EMPS = [
  { name: 'Arjun Sharma', ctc: '75,000', template: 'Senior Template', since: 'Jan 2022' },
  { name: 'Priya Nair', ctc: '60,000', template: 'Standard Template', since: 'Mar 2021' },
  { name: 'Rahul Mehta', ctc: '55,000', template: 'Standard Template', since: 'Jun 2024' },
  { name: 'Anjali Desai', ctc: '50,000', template: 'Standard Template', since: 'Sep 2022' },
];

export function EmployeeSalaryAssignment({ className }: { className?: string }) {
  return (
    <div className={classnames(style.root, className)}>
      <h2 className={style.title}>Employee Salary Assignment</h2>
      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead><tr><th>Employee</th><th>Monthly CTC</th><th>Template</th><th>Since</th><th>Action</th></tr></thead>
          <tbody>
            {EMPS.map(e => (
              <tr key={e.name}>
                <td style={{ fontWeight: 600 }}>{e.name}</td>
                <td>&#8377;{e.ctc}</td>
                <td><select className={style.select} defaultValue={e.template}><option>Standard Template</option><option>Senior Template</option><option>Management Template</option></select></td>
                <td>{e.since}</td>
                <td><button className={style.saveBtn}>Update</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
