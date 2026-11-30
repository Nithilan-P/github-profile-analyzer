import { motion } from 'framer-motion'
import { ArrowUpRight, Clock3, GitFork, Star } from 'lucide-react'
import { formatDate, formatNumber } from '../utils/format.js'

function RepoCard({ repo, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.055, 0.3) }}
      whileHover={{
        y: -4,
        transition: { duration: 0.18, ease: 'easeOut' },
      }}
      className="group flex min-h-44 flex-col rounded-xl border border-slate-800 bg-slate-950/45 p-4 transition-[border-color,box-shadow] duration-200 hover:border-violet-400/35 hover:shadow-[0_12px_34px_rgba(124,58,237,0.12)]"
    >
      <a
        href={repo.html_url}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${repo.full_name || repo.name} on GitHub in a new tab`}
        className="inline-flex min-w-0 items-center gap-1.5 rounded-sm text-sm font-semibold text-slate-100 transition-colors group-hover:text-violet-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
      >
        <span className="truncate">{repo.name}</span>
        <ArrowUpRight
          size={14}
          className="shrink-0 text-slate-500 transition-colors group-hover:text-violet-300"
          aria-hidden="true"
        />
      </a>

      <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-slate-400">
        {repo.description || 'No description provided.'}
      </p>

      <div className="mt-auto flex flex-wrap items-center gap-x-3.5 gap-y-2 pt-4 text-[11px] text-slate-500">
        {repo.language && (
          <span className="inline-flex items-center gap-1.5 text-slate-400">
            <span className="h-2 w-2 rounded-full bg-violet-400" />
            {repo.language}
          </span>
        )}
        <span className="inline-flex items-center gap-1">
          <Star size={13} className="text-amber-300/80" aria-hidden="true" />
          {formatNumber(repo.stargazers_count)}
        </span>
        <span className="inline-flex items-center gap-1">
          <GitFork size={13} aria-hidden="true" />
          {formatNumber(repo.forks_count)}
        </span>
        <span className="ml-auto inline-flex items-center gap-1">
          <Clock3 size={12} aria-hidden="true" />
          {formatDate(repo.updated_at)}
        </span>
      </div>
    </motion.article>
  )
}

export default RepoCard
