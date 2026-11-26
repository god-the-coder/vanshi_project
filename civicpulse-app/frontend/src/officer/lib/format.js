const asDate = (value) => {
  if (value == null || value === '') return null
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

export const shortId = (id) => (id == null || id === '' ? '-' : String(id).slice(0, 8))

export const formatDate = (value) => {
  const date = asDate(value)
  return date ? date.toLocaleDateString('en-IN') : '-'
}

export const formatDateTime = (value) => {
  const date = asDate(value)
  return date ? date.toLocaleString('en-IN') : '-'
}

export const formatCoords = (latitude, longitude) => {
  if (latitude == null || longitude == null) return 'No location'
  const lat = Number(latitude)
  const lng = Number(longitude)
  return Number.isFinite(lat) && Number.isFinite(lng)
    ? `${lat.toFixed(5)}, ${lng.toFixed(5)}`
    : 'No location'
}

export const formatConfidence = (value) => {
  if (value == null || value === '') return '-'
  const confidence = Number(value)
  if (!Number.isFinite(confidence)) return '-'
  return `${Math.round(confidence <= 1 ? confidence * 100 : confidence)}%`
}

export const formatSeverity = (value) => (value == null || value === '' ? '-' : String(value).toUpperCase())

export const formatScore = (value) => {
  if (value == null || value === '') return '-'
  const score = Number(value)
  return Number.isFinite(score) ? String(Math.round(score)) : '-'
}
