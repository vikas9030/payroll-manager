import { useState } from 'react';
import style from './payments-transactions.module.css';
import { PaymentsFilters } from '~/blocks/payments-transactions/payments-filters';
import { PaymentsList } from '~/blocks/payments-transactions/payments-list';
import { FailedPayments } from '~/blocks/payments-transactions/failed-payments';
import { PaymentDetails } from '~/blocks/payments-transactions/payment-details';

export default function PaymentsTransactions() {
  const [viewPayment, setViewPayment] = useState<any>(null);
  return (
    <div className={style.root}>
      <h1 className={style.pageTitle}>Payments &amp; Transactions</h1>
      <PaymentsFilters />
      {viewPayment ? (
        <PaymentDetails payment={viewPayment} onClose={() => setViewPayment(null)} />
      ) : (
        <div className={style.section}><PaymentsList onView={p => setViewPayment(p)} /></div>
      )}
      <div className={style.section}><FailedPayments /></div>
    </div>
  );
}
