import { useState } from 'react';
import style from './user-profile.module.css';
import { AvatarSection } from '~/blocks/user-profile/avatar-section';
import { ProfileDetails } from '~/blocks/user-profile/profile-details';
import { EditProfileForm } from '~/blocks/user-profile/edit-profile-form';
import { PasswordChange } from '~/blocks/user-profile/password-change';

export default function UserProfile() {
  const [editing, setEditing] = useState(false);
  return (
    <div className={style.root}>
      <h1 className={style.pageTitle}>My Profile</h1>
      <div className={style.layout}>
        <AvatarSection />
        <div className={style.right}>
          {editing ? (
            <EditProfileForm onCancel={() => setEditing(false)} />
          ) : (
            <ProfileDetails onEdit={() => setEditing(true)} />
          )}
          <PasswordChange />
        </div>
      </div>
    </div>
  );
}
