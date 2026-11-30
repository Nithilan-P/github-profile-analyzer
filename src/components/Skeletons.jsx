function Skeleton({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-lg bg-slate-800/80 ${className}`}
    />
  )
}

function ComparisonSkeletons() {
  return (
    <div
      role="status"
      aria-label="Loading profile comparison"
      aria-busy="true"
      className="mt-12 w-full space-y-4 text-left"
    >
      <span className="sr-only">Loading profile comparison…</span>
      <div className="grid gap-4 md:grid-cols-2">
        {[0, 1].map((item) => (
          <section
            key={item}
            className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/65"
          >
            <div className="flex flex-col items-center gap-4 p-5 sm:flex-row">
              <Skeleton className="h-20 w-20 shrink-0 rounded-full" />
              <div className="flex w-full flex-col items-center gap-3 sm:items-start">
                <Skeleton className="h-5 w-32 max-w-full" />
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-3/4 max-w-xs" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 border-t border-slate-800 p-4">
              {[0, 1, 2].map((stat) => (
                <Skeleton key={stat} className="mx-auto h-4 w-14 max-w-full" />
              ))}
            </div>
          </section>
        ))}
      </div>
      <section className="rounded-2xl border border-slate-800 bg-slate-900/65 p-5 sm:p-6">
        <Skeleton className="h-5 w-36" />
        <div className="mt-5 space-y-3">
          {[0, 1, 2, 3].map((row) => (
            <div key={row} className="grid grid-cols-3 gap-3">
              {[0, 1, 2].map((cell) => (
                <Skeleton key={cell} className="h-8 w-full" />
              ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function Skeletons({ variant = 'dashboard' }) {
  if (variant === 'comparison') return <ComparisonSkeletons />

  return (
    <div
      role="status"
      aria-label="Loading profile insights"
      aria-busy="true"
      className="mt-12 w-full space-y-4 text-left"
    >
      <span className="sr-only">Loading profile insights…</span>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/65 p-5 sm:p-7">
        <div className="flex flex-col items-center gap-6 sm:flex-row">
          <Skeleton className="h-24 w-24 shrink-0 rounded-full sm:h-28 sm:w-28" />
          <div className="flex w-full flex-col items-center gap-3 sm:items-start">
            <Skeleton className="h-6 w-44 max-w-full" />
            <Skeleton className="h-4 w-3/4 max-w-md" />
            <Skeleton className="h-4 w-52 max-w-full" />
          </div>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-800 pt-4">
          {[0, 1, 2].map((item) => (
            <Skeleton key={item} className="mx-auto h-5 w-16 sm:w-24" />
          ))}
        </div>
      </section>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[0, 1, 2, 3].map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-slate-800 bg-slate-900/65 p-4 sm:p-5"
          >
            <Skeleton className="h-4 w-24 max-w-full" />
            <Skeleton className="mt-5 h-7 w-20 max-w-full" />
          </div>
        ))}
      </div>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/65 p-5 sm:p-6">
        <Skeleton className="h-5 w-36" />
        <div className="mt-6 grid gap-6 sm:grid-cols-[150px_minmax(0,1fr)]">
          <Skeleton className="mx-auto h-36 w-36 rounded-full" />
          <div className="space-y-4">
            {[0, 1, 2, 3, 4, 5].map((item) => (
              <div key={item}>
                <Skeleton className="h-3 w-36 max-w-full" />
                <Skeleton className="mt-2 h-1.5 w-full rounded-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <section className="rounded-2xl border border-slate-800 bg-slate-900/65 p-5 sm:p-6">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="mx-auto mt-5 h-44 w-44 rounded-full" />
        </section>
        <section className="rounded-2xl border border-slate-800 bg-slate-900/65 p-5 sm:p-6">
          <Skeleton className="h-5 w-40" />
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[0, 1, 2, 3, 4, 5].map((item) => (
              <div
                key={item}
                className="rounded-xl border border-slate-800 bg-slate-950/45 p-4"
              >
                <Skeleton className="h-4 w-28 max-w-full" />
                <Skeleton className="mt-3 h-8 w-full" />
                <Skeleton className="mt-4 h-3 w-3/4" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default Skeletons
