export function shortId(id) {
  if (id == null || id === '') return '-'
  const value = String(id)
  return value.length > 8 ? value.slice(-8) : value
}

export function formatDate(value) {
  if (!value) return '-'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '-'
  return date.toLocaleDateString()
}

export function formatDateTime(value) {
  if (!value) return '-'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '-'
  return date.toLocaleString()
}

export function formatCoords(lat, lng) {
  if (lat == null || lng == null) return 'No location'
  const latitude = Number(lat)
  const longitude = Number(lng)
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return 'No location'
  return `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`
}

export function formatConfidence(value) {
  if (value == null || value === '') return '-'
  const number = Number(value)
  if (!Number.isFinite(number)) return '-'
  return `${Math.round(number <= 1 ? number * 100 : number)}%`
}

export function formatSeverity(value) {
  if (value == null || value === '') return '-'
  return String(value).replace(/_/g, ' ').replace(/\b\w/g, char => char.toUpperCase())
}

export function formatScore(value) {
  if (value == null || value === '') return '-'
  const number = Number(value)
  return Number.isFinite(number) ? String(Math.round(number)) : '-'
}