import { lazy, Suspense, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, FolderOpen, GitBranch, Sparkles } from 'lucide-react'
import ComparisonTable from './components/ComparisonTable.jsx'
import ErrorState from './components/ErrorState.jsx'
import ProfileCard from './components/ProfileCard.jsx'
import RepoCard from './components/RepoCard.jsx'
import SearchBar from './components/SearchBar.jsx'
import ScoreCard from './components/ScoreCard.jsx'
import Skeletons from './components/Skeletons.jsx'
import StatsRow from './components/StatsRow.jsx'
import useGitHub from './hooks/useGitHub.js'
import { normalizeGitHubUsername } from './utils/github.js'

const LazyLanguageChart = lazy(() => import('./components/LanguageChart.jsx'))
const exampleUsernames = ['torvalds', 'gaearon', 'sindresorhus']

function App() {
  const [username, setUsername] = useState('')
  const [query, setQuery] = useState('')
  const [inputError, setInputError] = useState('')
  const [requestId, setRequestId] = useState(0)
  const [compareMode, setCompareMode] = useState(false)
  const [compareQuery, setCompareQuery] = useState(['', ''])
  const [compareUsernames, setCompareUsernames] = useState(['', ''])
  const [compareRefreshKeys, setCompareRefreshKeys] = useState([0, 0])
  const activeUsername = compareMode ? compareUsernames[0] : username
  const activeRefreshKey = compareMode ? compareRefreshKeys[0] : requestId
  const primaryResult = useGitHub(activeUsername, activeRefreshKey)
  const secondaryResult = useGitHub(
    compareMode ? compareUsernames[1] : '',
    compareRefreshKeys[1],
  )
  const { user, repos, loading, error } = primaryResult
  const compareReady = Boolean(compareUsernames[0] && compareUsernames[1])
  const compareLoading =
    compareReady && (primaryResult.loading || secondaryResult.loading)
  const compareError = primaryResult.error || secondaryResult.error
  const comparisonLoaded =
    compareReady &&
    !compareLoading &&
    !compareError &&
    primaryResult.user &&
    secondaryResult.user
  const statusError = compareMode
    ? Boolean(inputError || compareError)
    : Boolean(inputError || error)
  const statusLoading = compareMode ? compareLoading : loading
  const topRepos = repos
    .filter((repo) => !repo.fork)
    .sort((first, second) => (second.stargazers_count || 0) - (first.stargazers_count || 0))
    .slice(0, 6)

  function handleSearch(nextUsername) {
    const normalizedUsername = normalizeGitHubUsername(nextUsername)
    if (!normalizedUsername) {
      setInputError('Enter a GitHub username or a github.com profile URL.')
      return
    }

    setInputError('')
    setQuery(normalizedUsername)
    setUsername(normalizedUsername)
    setRequestId((currentRequestId) => currentRequestId + 1)
  }

  function handleQueryChange(value) {
    setQuery(value)
    if (inputError) setInputError('')
  }

  function handleCompareMode() {
    setCompareQuery((currentQuery) => [
      currentQuery[0] || query || username,
      currentQuery[1],
    ])
    setCompareMode(true)
  }

  function handleCompareInput(index, value) {
    if (inputError) setInputError('')
    setCompareUsernames(['', ''])
    setCompareQuery((currentQuery) =>
      currentQuery.map((currentValue, currentIndex) =>
        currentIndex === index ? value : currentValue,
      ),
    )
  }

  function handleCompareSubmit(event) {
    event.preventDefault()
    const first = normalizeGitHubUsername(compareQuery[0])
    const second = normalizeGitHubUsername(compareQuery[1])
    if (!first || !second) {
      setInputError('Enter a username or profile URL for both developers.')
      return
    }

    setInputError('')
    setCompareQuery([first, second])
    setCompareUsernames([first, second])
    setCompareRefreshKeys((currentKeys) => [currentKeys[0] + 1, currentKeys[1] + 1])
  }

  function handleExampleClick(example) {
    if (!compareMode) {
      handleSearch(example)
      return
    }

    setInputError('')
    setCompareUsernames(['', ''])
    setCompareQuery((currentQuery) =>
      currentQuery[0].trim()
        ? [currentQuery[0], example]
        : [example, currentQuery[1]],
    )
  }

  function handleCompareRetry() {
    setCompareRefreshKeys((currentKeys) => [currentKeys[0] + 1, currentKeys[1] + 1])
  }

  function handleRetry() {
    setRequestId((currentRequestId) => currentRequestId + 1)
  }

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-slate-950 text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(ellipse_at_50%_-20%,rgba(139,92,246,0.17),transparent_65%)]"
      />

      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 sm:px-8">
        <a
          href="/"
          className="group flex items-center gap-3 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300"
          aria-label="GitScope home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-300/20 bg-violet-400/10 text-violet-300 shadow-[0_0_24px_rgba(139,92,246,0.12)] transition-colors group-hover:bg-violet-400/15">
            <GitBranch size={21} strokeWidth={2} />
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-white">
            GitScope<span className="text-violet-300">.</span>
          </span>
        </a>
        <div className="hidden items-center gap-2 rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-400 sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Public GitHub data
        </div>
      </header>

      <main className="relative z-10 flex flex-1 items-center px-6 pb-20 pt-14 sm:px-8 sm:pt-10">
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="mx-auto flex w-full max-w-5xl min-w-0 flex-col items-center text-center"
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/[0.07] px-3.5 py-1.5 text-xs font-medium text-violet-200">
            <Sparkles size={14} className="text-violet-300" />
            A clearer view of your GitHub profile
          </div>

          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-[-0.045em] text-white sm:text-6xl">
            Your GitHub story,
            <span className="mt-1 block bg-gradient-to-r from-violet-300 via-purple-300 to-fuchsia-300 bg-clip-text text-transparent">
              at a glance.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
            Turn a username into a thoughtful snapshot of projects, languages, and
            the work behind your profile.
          </p>

          <div className="mt-10 w-full max-w-3xl">
            <div
              role="group"
              aria-label="Profile analysis mode"
              className="mx-auto mb-6 inline-flex rounded-xl border border-slate-800 bg-slate-900/70 p-1"
            >
              <button
                type="button"
                aria-pressed={!compareMode}
                onClick={() => {
                  setInputError('')
                  setCompareMode(false)
                }}
                className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 ${
                  !compareMode
                    ? 'bg-slate-800 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Single profile
              </button>
              <button
                type="button"
                aria-pressed={compareMode}
                onClick={handleCompareMode}
                className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 ${
                  compareMode
                    ? 'bg-violet-500/20 text-violet-100 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Compare
              </button>
            </div>

            {compareMode ? (
              <form
                onSubmit={handleCompareSubmit}
                aria-label="Compare GitHub profiles"
                className="mx-auto max-w-2xl"
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  {compareQuery.map((value, index) => (
                    <label
                      key={index}
                      className="rounded-2xl border border-slate-700/80 bg-slate-900/90 p-3.5 text-left transition focus-within:border-violet-400/60 focus-within:ring-4 focus-within:ring-violet-400/10"
                    >
                      <span className="mb-2 block text-[11px] font-medium text-slate-500">
                        {index === 0 ? 'First developer' : 'Second developer'}
                      </span>
                      <span className="flex items-center gap-2">
                        <span className="text-sm text-violet-300" aria-hidden="true">
                          @
                        </span>
                        <input
                          type="text"
                          name={`compare-user-${index + 1}`}
                          autoComplete="off"
                          spellCheck="false"
                          required
                          value={value}
                          onChange={(event) =>
                            handleCompareInput(index, event.target.value)
                          }
                          aria-label={`${index === 0 ? 'First' : 'Second'} GitHub username`}
                          placeholder={index === 0 ? 'torvalds' : 'gaearon'}
                          className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
                        />
                      </span>
                    </label>
                  ))}
                </div>
                <button
                  type="submit"
                  disabled={!compareQuery.every((value) => value.trim())}
                  aria-label="Compare these GitHub profiles"
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <GitBranch size={16} aria-hidden="true" />
                  Compare profiles
                </button>
              </form>
            ) : (
              <div className="mx-auto max-w-xl">
                <SearchBar
                  value={query}
                  onChange={handleQueryChange}
                  onSearch={handleSearch}
                  loading={loading}
                />
              </div>
            )}

            <p
              aria-live="polite"
              className={`mt-3 text-xs ${
                statusError
                  ? 'text-rose-300'
                  : statusLoading
                    ? 'text-violet-200'
                    : 'text-slate-500'
              }`}
            >
              {compareMode
                ? inputError
                  ? inputError
                  : compareError
                    ? 'One or both profiles could not be loaded.'
                    : compareLoading
                      ? 'Looking up both GitHub profiles…'
                      : compareReady
                        ? 'Comparison is ready.'
                        : 'Enter two public usernames to compare their profiles.'
                : inputError
                  ? inputError
                  : error
                    ? 'Search failed. Try another username or retry below.'
                    : loading
                      ? 'Looking up this GitHub profile…'
                      : user
                        ? `Profile loaded for @${user.login}.`
                        : 'Search by username or paste a public GitHub profile URL.'}
            </p>
            <div
              role="group"
              aria-labelledby="example-usernames-label"
              className="mt-4 flex flex-wrap items-center justify-center gap-2"
            >
              <span id="example-usernames-label" className="mr-1 text-xs text-slate-500">
                Try an example:
              </span>
              {exampleUsernames.map((example) => (
                <button
                  key={example}
                  type="button"
                  aria-label={
                    compareMode
                      ? `Use ${example} in the comparison`
                      : `Analyze GitHub user ${example}`
                  }
                  aria-pressed={
                    compareMode
                      ? compareQuery.some(
                          (value) =>
                            normalizeGitHubUsername(value).toLowerCase() === example,
                        )
                      : username.toLowerCase() === example
                  }
                  onClick={() => handleExampleClick(example)}
                  className={`rounded-full border px-3 py-1 text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 ${
                    (compareMode
                      ? compareQuery.some(
                          (value) =>
                            normalizeGitHubUsername(value).toLowerCase() === example,
                        )
                      : username.toLowerCase() === example)
                      ? 'border-violet-400/40 bg-violet-400/10 text-violet-200'
                      : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  @{example}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-xs font-medium text-slate-500">
            <span>Repository insights</span>
            <span className="hidden h-1 w-1 rounded-full bg-slate-700 sm:block" />
            <span>Language breakdown</span>
            <span className="hidden h-1 w-1 rounded-full bg-slate-700 sm:block" />
            <span>Developer score</span>
          </div>

          {!compareMode && loading && <Skeletons />}
          {!compareMode && !loading && !inputError && error && (
            <ErrorState error={error} onRetry={handleRetry} />
          )}
          {compareMode && compareReady && compareLoading && (
            <Skeletons variant="comparison" />
          )}
          {compareMode && compareReady && !compareLoading && !inputError && compareError && (
            <ErrorState error={compareError} onRetry={handleCompareRetry} />
          )}
          {compareMode && comparisonLoaded && (
            <section
              aria-label={`Comparison of ${primaryResult.user.login} and ${secondaryResult.user.login}`}
              className="mt-12 w-full space-y-4 text-left"
            >
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-white">
                  Profile comparison
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  A side-by-side look at projects, audience, and developer score.
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <ProfileCard user={primaryResult.user} />
                <ProfileCard user={secondaryResult.user} />
              </div>
              <ComparisonTable
                firstUser={primaryResult.user}
                firstRepos={primaryResult.repos}
                secondUser={secondaryResult.user}
                secondRepos={secondaryResult.repos}
              />
            </section>
          )}
          {!compareMode && user && !loading && (
            <div className="mt-12 w-full space-y-4 text-left">
              <ProfileCard user={user} />
              <StatsRow user={user} repos={repos} />
              <ScoreCard user={user} repos={repos} />
              <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
                <Suspense
                  fallback={
                    <div className="flex min-h-72 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/65 text-sm text-slate-500">
                      Loading language chart…
                    </div>
                  }
                >
                  <LazyLanguageChart repos={repos} />
                </Suspense>
                <section
                  aria-labelledby="top-repositories-title"
                  className="rounded-2xl border border-slate-800 bg-slate-900/65 p-5 sm:p-6"
                >
                  <div className="mb-5">
                    <h2
                      id="top-repositories-title"
                      className="text-base font-semibold text-white"
                    >
                      Top repositories
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Your most-starred original projects
                    </p>
                  </div>
                  {topRepos.length ? (
                    <div className="grid gap-3 sm:grid-cols-2">
                      {topRepos.map((repo, index) => (
                        <RepoCard key={repo.id} repo={repo} index={index} />
                      ))}
                    </div>
                  ) : (
                    <div className="flex min-h-40 flex-col items-center justify-center rounded-xl border border-dashed border-slate-800 px-4 text-center">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800/70 text-slate-400">
                        <FolderOpen size={19} aria-hidden="true" />
                      </span>
                      <p className="mt-3 text-sm font-medium text-slate-300">
                        No original repositories yet
                      </p>
                      <p className="mt-1 max-w-xs text-xs leading-5 text-slate-500">
                        {repos.length
                          ? 'Only forked repositories are public on this profile, so there is nothing to rank.'
                          : 'This profile has no public repositories to analyze yet.'}
                      </p>
                    </div>
                  )}
                </section>
              </div>
            </div>
          )}
        </motion.section>
      </main>

      <footer className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 border-t border-slate-800/80 px-6 py-5 text-xs text-slate-500 sm:flex-row sm:px-8">
        <span>Built for the curious developer.</span>
        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-slate-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
        >
          Powered by GitHub&apos;s public API <ArrowUpRight size={13} />
        </a>
      </footer>
    </div>
  )
}

export default App
