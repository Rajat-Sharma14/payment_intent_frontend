function StatusBadge({ status }) {
  const normalized = (status || '').toLowerCase();
  let className = 'badge';

  if (normalized === 'pending') className += ' badge-pending';
  else if (normalized === 'success' || normalized === 'completed') className += ' badge-success';
  else className += ' badge-failed';

  return <span className={className}>{status}</span>;
}

export default StatusBadge;
