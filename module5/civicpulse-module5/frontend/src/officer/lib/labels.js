export const PRIORITY_STYLES = {
  HIGH: { hex: '#ef4444', label: 'High' },
  MEDIUM: { hex: '#f59e0b', label: 'Medium' },
  LOW: { hex: '#22c55e', label: 'Low' },
};

export const priorityStyle = (priority) => {
  const key = String(priority || '').toUpperCase();

  return PRIORITY_STYLES[key] || {
    hex: '#64748b',
    label: key || 'Unknown',
  };
};

export const STATUS_BADGE = {
  OPEN: 'bg-blue-100 text-blue-800',
  PENDING: 'bg-yellow-100 text-yellow-800',
  IN_PROGRESS: 'bg-orange-100 text-orange-800',
  RESOLVED: 'bg-green-100 text-green-800',
  REJECTED: 'bg-red-100 text-red-800',
  CLOSED: 'bg-gray-100 text-gray-800',
};

export const statusLabel = (status) => {
  if (!status) return 'Unknown';
  return String(status).replace(/_/g, ' ');
};
