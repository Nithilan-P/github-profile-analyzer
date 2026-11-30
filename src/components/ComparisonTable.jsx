import { Trophy } from 'lucide-react'
import { formatNumber } from '../utils/format.js'
import { calculateScore } from '../utils/score.js'

function sumStars(repos) {
  return repos
    .filter((repo) => !repo.fork)
    .reduce((total, repo) => total + (repo.stargazers_count || 0), 0)
}

function ComparisonTable({ firstUser, firstRepos, secondUser, secondRepos }) {
  const firstScore = calculateScore(firstUser, firstRepos).score
  const secondScore = calculateScore(secondUser, secondRepos).score
  const metrics = [
    {
      label: 'Stars',
      firstValue: sumStars(firstRepos),
      secondValue: sumStars(secondRepos),
      format: formatNumber,
    },
    {
      label: 'Followers',
      firstValue: firstUser.followers || 0,
      secondValue: secondUser.followers || 0,
      format: formatNumber,
    },
    {
      label: 'Public repos',
      firstValue: firstUser.public_repos || 0,
      secondValue: secondUser.public_repos || 0,
      format: formatNumber,
    },
    {
      label: 'Developer score',
      firstValue: firstScore,
      secondValue: secondScore,
      format: (value) => `${value} / 100`,
    },
  ]

  return (
    <section
      aria-labelledby="comparison-table-title"
      className="rounded-2xl border border-slate-800 bg-slate-900/65 p-4 text-left sm:p-6"
    >
      <div className="mb-4">
        <h3 id="comparison-table-title" className="text-base font-semibold text-white">
          Head-to-head
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Higher values are highlighted for each metric.
        </p>
      </div>
      <table className="w-full table-fixed border-separate border-spacing-y-1 text-sm">
        <caption className="sr-only">
          Comparison of stars, followers, public repositories, and developer score
        </caption>
        <thead>
          <tr className="text-xs text-slate-500">
            <th scope="col" className="w-[30%] px-2 pb-2 text-left font-medium sm:px-3">
              Metric
            </th>
            <th
              scope="col"
              className="w-[35%] px-2 pb-2 text-right font-medium sm:px-3"
              aria-label={`First profile, ${firstUser.login}`}
            >
              <span className="block truncate">@{firstUser.login}</span>
            </th>
            <th
              scope="col"
              className="w-[35%] px-2 pb-2 text-right font-medium sm:px-3"
              aria-label={`Second profile, ${secondUser.login}`}
            >
              <span className="block truncate">@{secondUser.login}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {metrics.map((metric) => {
            const winner =
              metric.firstValue > metric.secondValue
                ? 0
                : metric.secondValue > metric.firstValue
                  ? 1
                  : -1

            return (
              <tr key={metric.label} className="rounded-lg bg-slate-950/60">
                <th
                  scope="row"
                  className="rounded-l-lg px-2 py-3 text-left text-xs font-medium text-slate-300 sm:px-3 sm:text-sm"
                >
                  {metric.label}
                </th>
                {[metric.firstValue, metric.secondValue].map((value, index) => (
                  <td
                    key={index}
                    aria-label={`${index === 0 ? firstUser.login : secondUser.login}: ${metric.format(value)}${
                      winner === index ? ', leads this metric' : ''
                    }`}
                    className={`px-2 py-3 text-right tabular-nums sm:px-3 ${
                      winner === index
                        ? 'font-semibold text-violet-200'
                        : 'text-slate-400'
                    } ${index === 1 ? 'rounded-r-lg' : ''}`}
                  >
                    <span className="inline-flex max-w-full items-center justify-end gap-1.5">
                      {winner === index && (
                        <Trophy
                          size={13}
                          className="shrink-0 text-amber-300"
                          aria-hidden="true"
                        />
                      )}
                      <span className="truncate">{metric.format(value)}</span>
                    </span>
                  </td>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
    </section>
  )
}

export default ComparisonTable
