import { useState } from 'react';

function PaymentModal({ open, onClose, onSubmit, onVerify, loading, initResult, setInitResult }) {
  const [form, setForm] = useState({ amount: '', currency: 'USD', description: '' });

  if (!open) return null;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleContinue = () => {
    onSubmit(form);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        {!initResult ? (
          <>
            <h3>Initiate Payment</h3>
            <div className="form-grid">
              <label>
                Amount
                <input name="amount" type="number" value={form.amount} onChange={handleChange} />
              </label>
              <label>
                Currency
                <select name="currency" value={form.currency} onChange={handleChange}>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="INR">INR</option>
                </select>
              </label>
              <label>
                Description
                <textarea name="description" rows="3" value={form.description} onChange={handleChange} />
              </label>
            </div>
            <div className="modal-actions" style={{ marginTop: '1rem' }}>
              <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button className="btn btn-primary" onClick={handleContinue} disabled={loading}>
                {loading ? 'Processing...' : 'Continue'}
              </button>
            </div>
          </>
        ) : (
          <>
            <h3>Payment Initiated</h3>
            <div className="form-grid">
              <label>
                Transaction ID
                <input value={initResult.transactionId} readOnly />
              </label>
              <label>
                Checksum
                <input value={initResult.checksum} readOnly />
              </label>
            </div>
            <div className="modal-actions" style={{ marginTop: '1rem' }}>
              <button className="btn btn-secondary" onClick={() => { setInitResult(null); onClose(); }}>Close</button>
              <button className="btn btn-primary" onClick={() => onVerify(initResult.transactionId)}>Verify Payment</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default PaymentModal;
