import { useState } from 'react';
import style from './company-notices.module.css';
import { NoticesList } from '~/blocks/company-notices/notices-list';
import { NoticeView } from '~/blocks/company-notices/notice-view';

export default function CompanyNotices() {
  const [selected, setSelected] = useState<any>(null);
  return (
    <div className={style.root}>
      <h1 className={style.pageTitle}>Company Notices</h1>
      {selected ? (
        <NoticeView notice={selected} onBack={() => setSelected(null)} />
      ) : (
        <NoticesList onSelect={n => setSelected(n)} />
      )}
    </div>
  );
}
