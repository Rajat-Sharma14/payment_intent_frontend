import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import { deactivateUser, fetchAdminTransactions, fetchUsers } from '../api/services/adminService';
import Loader from '../components/Loader';

function AdminDashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = async (filter = statusFilter) => {
    setLoading(true);
    setError('');
    try {
      const [usersData, txData] = await Promise.all([fetchUsers(), fetchAdminTransactions(filter)]);
      console.log('Fetched users:', usersData);
      console.log('Fetched transactions:', txData);
      setUsers(usersData);
      setTransactions(txData);
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to load admin data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData(statusFilter);
  }, []);

  const handleFilterChange = async (e) => {
    const value = e.target.value;
    setStatusFilter(value);
    await loadData(value);
  };

  const handleDeactivate = async (userId) => {
    const result = await Swal.fire({
      title: 'Deactivate user?',
      text: 'Are you sure you want to deactivate this user?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, deactivate',
      cancelButtonText: 'Cancel',
      reverseButtons: true,
      confirmButtonColor: '#d33',
    });

    if (!result.isConfirmed) return;

    setError('');
    try {
      await deactivateUser(userId);
      await loadData();
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to deactivate user.');
    }
  };

  return (
    <div className="container">
      <div className="toolbar">
        <div>
          <h2 style={{ margin: 0 }}>Admin Panel</h2>
          <p style={{ margin: '0.2rem 0 0', color: '#64748b' }}>Manage users and payments</p>
        </div>
        {/* <button className="btn btn-secondary" onClick={handleLogout}>Logout</button> */}
      </div>

      {error ? <div className="error">{error}</div> : null}

      <div className="card">
        <div className="tabs">
          <button className={`btn tab-btn ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>Users</button>
          <button className={`btn tab-btn ${activeTab === 'transactions' ? 'active' : ''}`} onClick={() => setActiveTab('transactions')}>Transactions</button>
        </div>

        {loading ? <Loader /> : null}

        {!loading && activeTab === 'users' ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {users?.map((user) => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.active ? 'Active' : 'Inactive'}</td>
                    <td>
                      <button className="btn btn-danger" onClick={() => handleDeactivate(user.id)}>Deactivate User</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}

        {!loading && activeTab === 'transactions' ? (
          <>
            <div className="toolbar">
              <label style={{ minWidth: '200px' }}>
                Filter
                <select value={statusFilter} onChange={handleFilterChange}>
                  <option value="all">All</option>
                  <option value="pending">Pending</option>
                  <option value="success">Success</option>
                  <option value="failed">Failed</option>
                </select>
              </label>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Transaction ID</th>
                    <th>User Name</th>
                    <th>User Email</th>
                    <th>Amount</th>
                    <th>Currency</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((tx) => (
                    <tr key={tx.id}>
                      <td>{tx.id}</td>
                      <td>{tx.userName}</td>
                      <td>{tx.userEmail}</td>
                      <td>{tx.amount}</td>
                      <td>{tx.currency}</td>
                      <td><span className={`badge ${tx.status === 'Pending' ? 'badge-pending' : tx.status === 'Success' ? 'badge-success' : 'badge-failed'}`}>{tx.status}</span></td>
                      <td>{tx.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}

export default AdminDashboard;
