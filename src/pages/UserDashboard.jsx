import { useEffect, useState } from 'react';
import { fetchTransactions, initiatePayment, persistTransaction, verifyPayment } from '../api/services/paymentService';
import Loader from '../components/Loader';
import TransactionTable from '../components/TransactionTable';
import PaymentModal from '../components/PaymentModal';

function UserDashboard({ onLogout }) {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [initResult, setInitResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const loadTransactions = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchTransactions();
      setTransactions(data);
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to load transactions.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTransactions();
  }, []);

  const handleInitiate = async (payload) => {
    setSubmitting(true);
    setError('');
    try {
      const result = await initiatePayment(payload);
      const initData = result?.response?.data || result?.data || result;
      const transactionId = initData?.transactionId || result?.transactionId || result?.id || result?.transaction?.id;
      const checksum = initData?.checksum || result?.checksum || '';

      const transaction = persistTransaction({
        id: transactionId,
        amount: payload.amount,
        currency: payload.currency,
        status: 'Pending',
        createdAt: new Date().toISOString().slice(0, 10),
        description: payload.description,
      });

      setInitResult({
        ...result,
        ...transaction,
        transactionId,
        checksum,
      });
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to initiate payment.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerify = async (transactionId,checksum) => {
    setSubmitting(true);
    setError('');
    try {
      const verifyPayload = {
        transactionId,
        checksum: initResult?.checksum || checksum,
      };

      await verifyPayment(verifyPayload);
      persistTransaction({ id: transactionId, status: 'Success' });
      setModalOpen(false);
      setInitResult(null);
      await loadTransactions();
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to verify payment.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container">
      <div className="toolbar">
        <div>
          <h2 style={{ margin: 0 }}>Welcome</h2>
          <p style={{ margin: '0.2rem 0 0', color: '#64748b' }}>Manage your payments and verify pending requests</p>
        </div>
        <div className="row-actions">
          <button className="btn btn-primary" onClick={() => setModalOpen(true)}>Initiate Payment</button>
         
        </div>
      </div>

      {error ? <div className="error">{error}</div> : null}
      <div className="card">
        {loading ? <Loader /> : <TransactionTable transactions={transactions} onVerify={handleVerify} />}
      </div>

      <PaymentModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setInitResult(null);
        }}
        onSubmit={handleInitiate}
        onVerify={handleVerify}
        loading={submitting}
        initResult={initResult}
        setInitResult={setInitResult}
      />
    </div>
  );
}

export default UserDashboard;
