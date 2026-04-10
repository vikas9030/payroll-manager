import { useState } from 'react';
import style from './audit-logs.module.css';
import { AuditFilters } from '~/blocks/audit-logs/audit-filters';
import { AuditLogList } from '~/blocks/audit-logs/audit-log-list';
import { AuditDetails } from '~/blocks/audit-logs/audit-details';

export default function AuditLogs() {
  const [viewLog, setViewLog] = useState<any>(null);
  return (
    <div className={style.root}>
      <h1 className={style.pageTitle}>Audit Logs</h1>
      <AuditFilters />
      {viewLog ? (
        <AuditDetails log={viewLog} onClose={() => setViewLog(null)} />
      ) : (
        <AuditLogList onView={l => setViewLog(l)} />
      )}
    </div>
  );
}
