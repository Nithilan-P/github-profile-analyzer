import { motion } from 'framer-motion'
import { Code2, GitFork, Star, Timer } from 'lucide-react'
import { formatAccountAge, formatNumber } from '../utils/format.js'

const rowVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09 },
  },
}

const tileVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: 'easeOut' },
  },
}

function getRepositoryStats(repos) {
  const originalRepos = repos.filter((repo) => !repo.fork)
  const languageCounts = new Map()

  for (const repo of originalRepos) {
    if (repo.language) {
      languageCounts.set(
        repo.language,
        (languageCounts.get(repo.language) || 0) + 1,
      )
    }
  }

  const topLanguage =
    [...languageCounts.entries()].sort((first, second) => second[1] - first[1])[0]?.[0] ||
    '—'

  return {
    stars: originalRepos.reduce((total, repo) => total + (repo.stargazers_count || 0), 0),
    forks: originalRepos.reduce((total, repo) => total + (repo.forks_count || 0), 0),
    topLanguage,
  }
}

function StatsRow({ user, repos = [] }) {
  if (!user) return null

  const { stars, forks, topLanguage } = getRepositoryStats(repos)
  const stats = [
    { label: 'Total stars', value: formatNumber(stars), Icon: Star },
    { label: 'Total forks', value: formatNumber(forks), Icon: GitFork },
    { label: 'Account age', value: formatAccountAge(user.created_at), Icon: Timer },
    { label: 'Top language', value: topLanguage, Icon: Code2 },
  ]

  return (
    <motion.div
      variants={rowVariants}
      initial="hidden"
      animate="visible"
      className="grid w-full grid-cols-2 gap-3 lg:grid-cols-4"
    >
      {stats.map(({ label, value, Icon }) => (
        <motion.article
          key={label}
          variants={tileVariants}
          whileHover={{ y: -3, transition: { duration: 0.18 } }}
          className="rounded-2xl border border-slate-800 bg-slate-900/65 p-4 text-left transition-colors hover:border-violet-400/25 sm:p-5"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400 sm:text-sm">{label}</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-300/10 bg-violet-400/[0.08] text-violet-300">
              <Icon size={16} aria-hidden="true" />
            </span>
          </div>
          <p className="mt-4 truncate text-xl font-semibold tracking-tight text-white sm:text-2xl">
            {value}
          </p>
        </motion.article>
      ))}
    </motion.div>
  )
}

export default StatsRow
