import api from '../axios';

const normalizeUser = (user = {}) => ({
  id: user?.id || user?._id || '',
  name: user?.name ?? '',
  email: user?.email ?? '',
  active: user?.isActive ?? false,
});

const normalizeTransaction = (transaction = {}) => ({
  id: transaction?.transactionId || transaction?.id || transaction?._id || '',
  userName: transaction?.name || '',
  userEmail: transaction?.email || transaction?.userEmail || '',
  amount: transaction?.amount ?? 0,
  currency: transaction?.currency ?? 'USD',
  status: transaction?.status ?? 'Pending',
  date: transaction?.createdAt || transaction?.created_at || '',
});

export const fetchUsers = async () => {
  const response = await api.get('/admin/users');
  const payload = response.data?.response.data;
  const users = Array.isArray(payload) ? payload : Array.isArray(payload?.users) ? payload.users : [];
  return users.map(normalizeUser);
};

export const deactivateUser = async (userId) => {
  const response = await api.post(`/admin/deactivateUser/${userId}`);
  return response.data;
};

export const fetchAdminTransactions = async (status = 'all') => {
  const response = await api.get('/admin/transactions');
  const payload = response.data?.response?.data;
  const transactions = Array.isArray(payload) ? payload : Array.isArray(payload?.transactions) ? payload.transactions : [];
  const normalizedTransactions = transactions.map(normalizeTransaction);

  if (status === 'all') return normalizedTransactions;
  return normalizedTransactions.filter((tx) => tx.status?.toLowerCase() === status);
};
