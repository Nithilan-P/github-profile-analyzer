import { useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

const chartColors = [
  '#a78bfa',
  '#8b5cf6',
  '#7c3aed',
  '#c4b5fd',
  '#6d28d9',
  '#ddd6fe',
  '#475569',
]

function getLanguageData(repos) {
  const counts = new Map()
  for (const repo of repos) {
    if (!repo.fork && repo.language) {
      counts.set(repo.language, (counts.get(repo.language) || 0) + 1)
    }
  }

  const sortedLanguages = [...counts.entries()]
    .map(([name, value]) => ({ name, value }))
    .sort((first, second) => second.value - first.value)

  const topLanguages = sortedLanguages.slice(0, 6)
  const otherCount = sortedLanguages
    .slice(6)
    .reduce((total, language) => total + language.value, 0)

  if (otherCount > 0) topLanguages.push({ name: 'Other', value: otherCount })
  return topLanguages.map((language, index) => ({
    ...language,
    color: chartColors[index],
  }))
}

function ChartTooltip({ active, payload }) {
  if (!active || !payload?.length) return null

  const language = payload[0].payload
  const total = payload[0].payload.total
  const percentage = total ? Math.round((language.value / total) * 100) : 0

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 shadow-xl">
      <p className="text-sm font-medium text-white">{language.name}</p>
      <p className="mt-1 text-xs text-slate-400">
        {language.value} {language.value === 1 ? 'repository' : 'repositories'} ·{' '}
        {percentage}%
      </p>
    </div>
  )
}

function LanguageChart({ repos = [] }) {
  const languages = useMemo(() => getLanguageData(repos), [repos])
  const total = languages.reduce((sum, language) => sum + language.value, 0)
  const chartData = languages.map((language) => ({ ...language, total }))

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      aria-labelledby="language-chart-title"
      className="rounded-2xl border border-slate-800 bg-slate-900/65 p-5 text-left sm:p-6"
    >
      <div>
        <h2 id="language-chart-title" className="text-base font-semibold text-white">
          Language breakdown
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Original repositories by primary language
        </p>
      </div>

      {total ? (
        <div className="mt-5 flex flex-col items-center gap-4 sm:flex-row sm:justify-between sm:gap-2">
          <div className="relative h-48 w-full max-w-[208px] shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={58}
                  outerRadius={84}
                  paddingAngle={3}
                  stroke="none"
                  isAnimationActive
                >
                  {chartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-semibold tabular-nums text-white">{total}</span>
              <span className="mt-0.5 text-[11px] text-slate-500">repositories</span>
            </div>
          </div>

          <ul className="w-full space-y-3 sm:min-w-0">
            {chartData.map((language) => {
              const percentage = Math.round((language.value / total) * 100)
              return (
                <li
                  key={language.name}
                  className="flex items-center justify-between gap-3 text-xs"
                >
                  <span className="flex min-w-0 items-center gap-2.5 text-slate-300">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: language.color }}
                    />
                    <span className="truncate">{language.name}</span>
                  </span>
                  <span className="shrink-0 tabular-nums text-slate-500">
                    {percentage}%
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      ) : (
        <div className="mt-5 flex h-48 items-center justify-center rounded-xl border border-dashed border-slate-800 text-center text-sm text-slate-500">
          No language data available yet.
        </div>
      )}
    </motion.section>
  )
}

export default LanguageChart
