const compactNumberFormatter = new Intl.NumberFormat('en', {
  notation: 'compact',
  maximumFractionDigits: 1,
})

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})

export function formatNumber(value) {
  const number = Number(value)
  if (!Number.isFinite(number)) return '0'
  return compactNumberFormatter
    .format(number)
    .replace(/([KMBT])$/, (suffix) => suffix.toLowerCase())
}

export function formatDate(value) {
  const date = new Date(value)
  if (!Number.isFinite(date.getTime())) return '—'
  return dateFormatter.format(date)
}

export function formatAccountAge(value, currentDate = new Date()) {
  const createdAt = new Date(value)
  const now = new Date(currentDate)
  if (
    !Number.isFinite(createdAt.getTime()) ||
    !Number.isFinite(now.getTime()) ||
    createdAt > now
  ) {
    return '—'
  }

  let years = now.getFullYear() - createdAt.getFullYear()
  let months = now.getMonth() - createdAt.getMonth()
  if (now.getDate() < createdAt.getDate()) months -= 1
  if (months < 0) {
    years -= 1
    months += 12
  }

  if (years > 0) {
    return `${years} ${years === 1 ? 'year' : 'years'}${
      months ? `, ${months} ${months === 1 ? 'month' : 'months'}` : ''
    }`
  }
  if (months > 0) return `${months} ${months === 1 ? 'month' : 'months'}`
  return 'Less than a month'
}
