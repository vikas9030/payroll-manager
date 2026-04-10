import { useState } from 'react';
import style from './contact-management.module.css';
import { ContactsHeader } from '~/blocks/contact-management/contacts-header';
import { ContactsList } from '~/blocks/contact-management/contacts-list';
import { CreateContactButton } from '~/blocks/contact-management/create-contact-button';
import { ContactForm } from '~/blocks/contact-management/contact-form';
import { ContactProfile } from '~/blocks/contact-management/contact-profile';
import { ContactNotes } from '~/blocks/contact-management/contact-notes';
import { ContactReminders } from '~/blocks/contact-management/contact-reminders';

export default function ContactManagement() {
  const [showForm, setShowForm] = useState(false);
  const [editContact, setEditContact] = useState<any>(null);
  const [viewContact, setViewContact] = useState<any>(null);

  return (
    <div className={style.root}>
      <div className={style.topBar}>
        <ContactsHeader />
        <CreateContactButton onClick={() => { setEditContact(null); setShowForm(true); }} />
      </div>
      {viewContact ? (
        <>
          <div className={style.section}><ContactProfile contact={viewContact} onEdit={() => { setEditContact(viewContact); setShowForm(true); }} onClose={() => setViewContact(null)} /></div>
          <div className={style.grid2}>
            <ContactNotes />
            <ContactReminders />
          </div>
        </>
      ) : (
        <ContactsList onView={c => setViewContact(c)} onEdit={c => { setEditContact(c); setShowForm(true); }} />
      )}
      {showForm && <ContactForm contact={editContact} onClose={() => setShowForm(false)} />}
    </div>
  );
}
