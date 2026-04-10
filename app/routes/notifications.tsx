import style from './notifications.module.css';
import { NotificationsList } from '~/blocks/notifications/notifications-list';
import { MarkAsRead } from '~/blocks/notifications/mark-as-read';
import { NotificationPreferences } from '~/blocks/notifications/notification-preferences';

export default function Notifications() {
  return (
    <div className={style.root}>
      <h1 className={style.pageTitle}>Notifications</h1>
      <MarkAsRead />
      <div className={style.section}><NotificationsList /></div>
      <NotificationPreferences />
    </div>
  );
}
