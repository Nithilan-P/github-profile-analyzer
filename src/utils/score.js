const DAY_IN_MS = 24 * 60 * 60 * 1000
const RECENT_WINDOW_DAYS = 90

function toCount(value) {
  const count = Number(value)
  return Number.isFinite(count) && count > 0 ? count : 0
}

function logarithmicScore(value, benchmark) {
  return Math.min((Math.log1p(value) / Math.log1p(benchmark)) * 100, 100)
}

function linearScore(value, benchmark) {
  return Math.min((value / benchmark) * 100, 100)
}

function accountAgeInDays(createdAt, now) {
  const createdAtMs = new Date(createdAt).getTime()
  if (!Number.isFinite(createdAtMs) || createdAtMs > now) return 0
  return (now - createdAtMs) / DAY_IN_MS
}

export function calculateScore(user, repos = [], currentDate = new Date()) {
  const now = new Date(currentDate).getTime()
  const safeNow = Number.isFinite(now) ? now : Date.now()
  const originalRepos = Array.isArray(repos) ? repos.filter((repo) => !repo.fork) : []
  const totalStars = originalRepos.reduce(
    (total, repo) => total + toCount(repo.stargazers_count),
    0,
  )
  const recentRepos = originalRepos.filter((repo) => {
    const updatedAt = new Date(repo.updated_at).getTime()
    const daysSinceUpdate = (safeNow - updatedAt) / DAY_IN_MS
    return (
      Number.isFinite(updatedAt) &&
      daysSinceUpdate >= 0 &&
      daysSinceUpdate <= RECENT_WINDOW_DAYS
    )
  }).length
  const languages = new Set(
    originalRepos.map((repo) => repo.language).filter((language) => Boolean(language)),
  )
  const accountAgeDays = accountAgeInDays(user?.created_at, safeNow)

  const metrics = [
    {
      key: 'stars',
      label: 'Repository stars',
      weight: 30,
      normalized: logarithmicScore(totalStars, 10000),
    },
    {
      key: 'followers',
      label: 'Followers',
      weight: 20,
      normalized: logarithmicScore(toCount(user?.followers), 10000),
    },
    {
      key: 'repositories',
      label: 'Public repositories',
      weight: 15,
      normalized: linearScore(toCount(user?.public_repos), 50),
    },
    {
      key: 'accountAge',
      label: 'Account age',
      weight: 10,
      normalized: linearScore(accountAgeDays, 10 * 365.25),
    },
    {
      key: 'recentActivity',
      label: 'Updated in last 90 days',
      weight: 15,
      normalized: linearScore(recentRepos, 10),
    },
    {
      key: 'languageDiversity',
      label: 'Language diversity',
      weight: 10,
      normalized: linearScore(languages.size, 8),
    },
  ]

  const weightedScore = metrics.reduce(
    (total, metric) => total + (metric.normalized * metric.weight) / 100,
    0,
  )

  return {
    score: Math.max(0, Math.min(100, Math.round(weightedScore))),
    breakdown: metrics.map(({ normalized, ...metric }) => ({
      ...metric,
      score: Math.round(normalized),
      points: Number(((normalized * metric.weight) / 100).toFixed(1)),
    })),
  }
}
