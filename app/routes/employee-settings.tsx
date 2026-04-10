import style from './employee-settings.module.css';
import { EmployeePasswordChange } from '~/blocks/employee-settings/password-change';
import { EmployeeNotificationPreferences } from '~/blocks/employee-settings/notification-preferences';

export default function EmployeeSettings() {
  return (
    <div className={style.root}>
      <h1 className={style.pageTitle}>My Settings</h1>
      <div className={style.section}><EmployeePasswordChange /></div>
      <EmployeeNotificationPreferences />
    </div>
  );
}
