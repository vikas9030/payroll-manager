import { useState } from 'react';
import style from './invoices.module.css';
import { InvoicesFilters } from '~/blocks/invoices/invoices-filters';
import { InvoicesList } from '~/blocks/invoices/invoices-list';
import { InvoiceView } from '~/blocks/invoices/invoice-view';

export default function Invoices() {
  const [viewInvoice, setViewInvoice] = useState<any>(null);
  return (
    <div className={style.root}>
      <div className={style.pageHeader}>
        <div><h1 className={style.title}>Invoices</h1><p className={style.subtitle}>View and manage subscription invoices.</p></div>
      </div>
      <InvoicesFilters />
      {viewInvoice ? (
        <InvoiceView invoice={viewInvoice} onClose={() => setViewInvoice(null)} />
      ) : (
        <InvoicesList onView={i => setViewInvoice(i)} />
      )}
    </div>
  );
}
