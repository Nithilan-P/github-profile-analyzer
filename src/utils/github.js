const USERNAME_PATTERN = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/
const GITHUB_PROFILE_URL_PATTERN = /^(?:https?:\/\/)?(?:www\.)?github\.com(?:\/|$)/i

export function normalizeGitHubUsername(value) {
  if (typeof value !== 'string') return ''

  const input = value.trim().replace(/^@/, '')
  if (!input) return ''

  if (GITHUB_PROFILE_URL_PATTERN.test(input)) {
    try {
      const profileUrl = new URL(
        /^https?:\/\//i.test(input) ? input : `https://${input}`,
      )
      if (!['github.com', 'www.github.com'].includes(profileUrl.hostname.toLowerCase())) {
        return ''
      }

      const pathSegments = profileUrl.pathname.split('/').filter(Boolean)
      const username = pathSegments.length === 1 ? decodeURIComponent(pathSegments[0]) : ''
      return USERNAME_PATTERN.test(username) ? username : ''
    } catch {
      return ''
    }
  }

  if (input.includes('://') || /[/?#]/.test(input)) return ''
  return USERNAME_PATTERN.test(input) ? input : ''
}
