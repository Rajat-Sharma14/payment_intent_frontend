import api from '../axios';

const normalizeTransaction = (payload = {}) => ({
  id: payload?.transactionId || payload?.id || payload?._id || '',
  amount: payload?.amount ?? 0,
  currency: payload?.currency ?? 'USD',
  status: payload?.status ?? 'Pending',
  checksum: payload?.checksum || '',  
  createdAt: payload?.createdAt || payload?.created_at || new Date().toISOString().slice(0, 10),
  description: payload?.description ?? '',
});

export const persistTransaction = (transaction) => {
  return normalizeTransaction(transaction);
};

export const fetchTransactions = async () => {
  try {
    const response = await api.get('/auth/transactions');
    console.log('fetchTransactions response:', response);
    const payload = response.data?.response?.data;
    const transactions = Array.isArray(payload) ? payload : [];
    return transactions.map((entry) => normalizeTransaction(entry));
  } catch (error) {
    throw error;
  }
};

export const initiatePayment = async (payload) => {
  const response = await api.post('/payment/initiate', payload);
  return response.data;
};

export const verifyPayment = async (payload) => {
  const response = await api.post('/payment/verify', payload);
  return response.data;
};
