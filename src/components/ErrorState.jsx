import { CircleAlert, RefreshCw } from 'lucide-react'

function getErrorCopy(error) {
  if (error === 'User not found') {
    return {
      title: 'No profile found',
      message: "We couldn't find that username. Check the spelling and try again.",
    }
  }
  if (error === 'GitHub API rate limit reached, try again later') {
    return {
      title: 'GitHub is taking a breather',
      message: 'The public API rate limit was reached. Give it a little time, then retry.',
    }
  }
  return {
    title: 'We couldn’t load this profile',
    message: error || 'Something went wrong while contacting GitHub. Please try again.',
  }
}

function ErrorState({ error, onRetry }) {
  const copy = getErrorCopy(error)

  return (
    <section
      role="alert"
      aria-live="assertive"
      className="mt-12 flex w-full flex-col items-center rounded-2xl border border-rose-400/15 bg-slate-900/70 px-5 py-10 text-center sm:px-8"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-300/15 bg-rose-400/[0.08] text-rose-300">
        <CircleAlert size={22} aria-hidden="true" />
      </span>
      <h2 className="mt-4 text-lg font-semibold text-white">{copy.title}</h2>
      <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">{copy.message}</p>
      <button
        type="button"
        onClick={onRetry}
        aria-label="Retry GitHub profile lookup"
        className="mt-5 inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-violet-400/40 hover:bg-slate-800 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
      >
        <RefreshCw size={15} aria-hidden="true" />
        Try again
      </button>
    </section>
  )
}

export default ErrorState
