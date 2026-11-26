export const shortId = (id) =>
  id ? String(id).slice(0, 8) : 'N/A';

export const formatDateTime = (date) => {
  if (!date) return 'N/A';
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? 'N/A' : parsed.toLocaleString('en-IN');
};

export const formatConfidence = (value) => {
  if (value == null || Number.isNaN(Number(value))) return 'N/A';
  const n = Number(value);
  return `${Math.round(n <= 1 ? n * 100 : n)}%`;
};

export const formatCoords = (lat, lng) =>
  lat == null || lng == null ? 'N/A' : `${lat}, ${lng}`;

export const formatSeverity = (severity) =>
  severity ? String(severity).toUpperCase() : 'N/A';

export const formatScore = (value) => {
  if (value == null || Number.isNaN(Number(value))) return 'N/A';
  return Number(value).toFixed(1);
};

export const formatDate = (date) => {
  if (!date) return 'N/A';
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime())
    ? 'N/A'
    : parsed.toLocaleDateString('en-IN');
};
