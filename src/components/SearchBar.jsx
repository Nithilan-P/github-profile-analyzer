import { ArrowRight, Search } from 'lucide-react'

function SearchBar({ value, onChange, onSearch, loading = false }) {
  function handleSubmit(event) {
    event.preventDefault()
    const trimmedUsername = value.trim().replace(/^@/, '')
    if (trimmedUsername) onSearch(trimmedUsername)
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Profile search"
      className="flex w-full items-center gap-2 rounded-2xl border border-slate-700/80 bg-slate-900/90 p-2 shadow-[0_16px_50px_rgba(0,0,0,0.28)] transition focus-within:border-violet-400/60 focus-within:ring-4 focus-within:ring-violet-400/10"
    >
      <Search size={19} className="ml-3 shrink-0 text-slate-500" aria-hidden="true" />
      <label className="sr-only" htmlFor="github-username">
        GitHub username or profile URL
      </label>
      <input
        id="github-username"
        name="username"
        autoComplete="off"
        spellCheck="false"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Username or GitHub profile URL"
        className="min-w-0 flex-1 bg-transparent px-1 py-3 text-sm text-white outline-none placeholder:text-slate-500 sm:text-base"
      />
      <button
        type="submit"
        disabled={!value.trim()}
        aria-label="Analyze GitHub profile"
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-violet-500 px-3 py-3 text-sm font-semibold text-white transition hover:bg-violet-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 disabled:cursor-not-allowed disabled:opacity-45 sm:px-5"
      >
        <span className="hidden sm:inline">
          {loading ? 'Analyzing…' : 'Analyze profile'}
        </span>
        <span className="sm:hidden">{loading ? 'Loading…' : 'Analyze'}</span>
        <ArrowRight size={16} aria-hidden="true" />
      </button>
    </form>
  )
}

export default SearchBar
