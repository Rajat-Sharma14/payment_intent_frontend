import StatusBadge from './StatusBadge';

function TransactionTable({ transactions, onVerify }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Transaction ID</th>
            <th>Amount</th>
            <th>Currency</th>
            <th>Status</th>
            <th>Created Date</th>
            {/* <th>Action</th> */}
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr key={tx.id}>
              <td>{tx.id}</td>
              <td>{tx.amount}</td>
              <td>{tx.currency}</td>
              <td><StatusBadge status={tx.status} /></td>
              <td>{tx.createdAt}</td>
              <td>
                {tx.status?.toLowerCase() === 'pending' ? (
                  <button className="btn btn-primary" onClick={() => onVerify(tx.id,tx.checksum)}>
                    Verify
                  </button>
                ) : (
                  '-'
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionTable;
