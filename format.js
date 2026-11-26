
export const shortId = (id) => {
  if (!id) return "N/A";
  return String(id).slice(0, 8);
};

export const formatDate = (date) => {
  if (!date) return "N/A";
  return new Date(date).toLocaleDateString("en-IN");
};

export const formatDateTime = (date) => {
  if (!date) return "N/A";
  return new Date(date).toLocaleString("en-IN");
};

export const formatCoords = (lat, lng) => {
  if (lat == null || lng == null) return "N/A";
  return `${lat}, ${lng}`;
};

export const formatConfidence = (value) => {
  if (value == null) return "N/A";
  return `${Math.round(Number(value) * 100)}%`;
};

export const formatSeverity = (value) => {
  if (!value) return "N/A";
  return String(value).toUpperCase();
};

export const formatScore = (value) => {
  if (value == null) return "N/A";
  return Number(value).toFixed(1);
};
