export const PRIORITY_STYLES = {
  CRITICAL: {
    label: 'Critical',
    badge: 'bg-high-tint text-high-text',
    rail: 'bg-high-rail',
    hex: '#7F1D1D',
  },
  HIGH: {
    label: 'High',
    badge: 'bg-high-tint text-high-text',
    rail: 'bg-high-rail',
    hex: '#A3292C',
  },
  MEDIUM: {
    label: 'Medium',
    badge: 'bg-medium-tint text-medium-text',
    rail: 'bg-medium-rail',
    hex: '#BD681E',
  },
  LOW: {
    label: 'Low',
    badge: 'bg-low-tint text-low-text',
    rail: 'bg-low-rail',
    hex: '#266B46',
  },
}

const UNRATED_STYLE = {
  label: 'Unrated',
  badge: 'bg-paper text-muted',
  rail: 'bg-line',
  hex: '#665C59',
}

export const priorityStyle = (band) => PRIORITY_STYLES[String(band || '').toUpperCase()] || UNRATED_STYLE

export const statusLabel = (status) => {
  if (!status) return 'Unknown'
  return String(status)
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ')
}

export const STATUS_BADGE = {
  submitted: 'bg-paper text-muted',
  assigned: 'bg-medium-tint text-medium-text',
  in_progress: 'bg-medium-tint text-medium-text',
  resolved: 'bg-low-tint text-low-text',
}
