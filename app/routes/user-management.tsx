import { useState } from 'react';
import style from './user-management.module.css';
import { UsersList } from '~/blocks/user-management/users-list';
import { CreateUserButton } from '~/blocks/user-management/create-user-button';
import { UserForm } from '~/blocks/user-management/user-form';
import { PermissionsAssignment } from '~/blocks/user-management/permissions-assignment';

export default function UserManagement() {
  const [showForm, setShowForm] = useState(false);
  const [editUser, setEditUser] = useState<any>(null);
  return (
    <div className={style.root}>
      <div className={style.pageHeader}>
        <div><h1 className={style.title}>User Management</h1><p className={style.subtitle}>Manage users, roles, and permissions.</p></div>
        <CreateUserButton onClick={() => { setEditUser(null); setShowForm(true); }} />
      </div>
      <div className={style.section}><UsersList onEdit={u => { setEditUser(u); setShowForm(true); }} /></div>
      <div className={style.section}><PermissionsAssignment /></div>
      {showForm && <UserForm user={editUser} onClose={() => setShowForm(false)} />}
    </div>
  );
}
