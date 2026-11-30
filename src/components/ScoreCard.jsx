import { motion } from 'framer-motion'
import { CircleHelp, Sparkles } from 'lucide-react'
import { calculateScore } from '../utils/score.js'

const rowVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, delay: index * 0.07 },
  }),
}

function getTier(score) {
  if (score >= 75) return 'Elite'
  if (score >= 50) return 'Pro'
  if (score >= 25) return 'Rising'
  return 'Beginner'
}

function ScoreCard({ user, repos = [] }) {
  if (!user) return null

  const { score, breakdown } = calculateScore(user, repos)
  const radius = 48
  const circumference = 2 * Math.PI * radius

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      aria-labelledby="developer-score-title"
      className="rounded-2xl border border-slate-800 bg-slate-900/65 p-5 text-left sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles size={15} className="text-violet-300" aria-hidden="true" />
            <h2 id="developer-score-title" className="text-base font-semibold text-white">
              Developer score
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            A snapshot of your public GitHub activity
          </p>
        </div>
        <span className="rounded-full border border-violet-300/20 bg-violet-400/[0.08] px-3 py-1 text-xs font-medium text-violet-200">
          {getTier(score)}
        </span>
      </div>

      <div className="mt-6 grid items-center gap-7 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-9">
        <div className="relative mx-auto h-[140px] w-[140px]">
          <svg
            viewBox="0 0 120 120"
            className="h-full w-full -rotate-90 overflow-visible"
            role="img"
            aria-label={`Developer score: ${score} out of 100`}
          >
            <defs>
              <linearGradient id="score-ring-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#c4b5fd" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke="#1e293b"
              strokeWidth="8"
            />
            <motion.circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke="url(#score-ring-gradient)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: circumference * (1 - score / 100) }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
            />
          </svg>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.35 }}
              className="text-4xl font-semibold leading-none tracking-tight text-white"
            >
              {score}
            </motion.span>
            <span className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">
              out of 100
            </span>
          </div>
        </div>

        <div className="space-y-3.5">
          {breakdown.map((metric, index) => (
            <motion.div
              key={metric.key}
              custom={index}
              variants={rowVariants}
              initial="hidden"
              animate="visible"
            >
              <div className="mb-1.5 flex items-center justify-between gap-3 text-xs">
                <span className="truncate text-slate-300">{metric.label}</span>
                <span className="shrink-0 tabular-nums text-slate-500">
                  {metric.points.toFixed(1)} / {metric.weight} pts
                </span>
              </div>
              <div
                className="h-1.5 overflow-hidden rounded-full bg-slate-800"
                role="progressbar"
                aria-label={`${metric.label} score`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={metric.score}
              >
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${metric.score}%` }}
                  transition={{
                    duration: 0.65,
                    delay: 0.2 + index * 0.07,
                    ease: 'easeOut',
                  }}
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <details className="group mt-5 border-t border-slate-800 pt-4">
        <summary className="flex cursor-pointer list-none items-center gap-2 rounded-sm text-xs font-medium text-slate-400 transition-colors hover:text-violet-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 [&::-webkit-details-marker]:hidden">
          <CircleHelp size={14} className="text-slate-500" aria-hidden="true" />
          How is this calculated?
          <span className="ml-auto text-slate-600 transition-transform group-open:rotate-180">
            ↓
          </span>
        </summary>
        <p className="mt-3 max-w-3xl text-xs leading-5 text-slate-500">
          Each category is normalized to 100, then weighted: stars (30%, log-scaled to
          10k), followers (20%, log-scaled to 10k), public repos (15%, up to 50),
          account age (10%, up to 10 years), original repos updated in the last 90 days
          (15%, up to 10), and distinct languages (10%, up to 8). The weighted points
          add up to your score.
        </p>
      </details>
    </motion.section>
  )
}

export default ScoreCard
