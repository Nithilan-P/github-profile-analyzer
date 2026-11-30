import { motion } from 'framer-motion'
import { BookUser, CalendarDays, MapPin, Users, UserRoundPlus } from 'lucide-react'
import { formatDate, formatNumber } from '../utils/format.js'

function ProfileCard({ user }) {
  if (!user) return null

  const profileName = user.name || user.login
  const profileUrl = user.html_url || `https://github.com/${user.login}`
  const profileStats = [
    { label: 'Followers', value: user.followers, Icon: Users },
    { label: 'Following', value: user.following, Icon: UserRoundPlus },
    { label: 'Public repos', value: user.public_repos, Icon: BookUser },
  ]

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      aria-label={`${profileName}'s GitHub profile`}
      className="w-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/75 text-left shadow-[0_20px_70px_rgba(0,0,0,0.2)]"
    >
      <div className="flex flex-col gap-6 p-5 sm:flex-row sm:items-center sm:gap-7 sm:p-7">
        <div className="mx-auto shrink-0 sm:mx-0">
          <div className="rounded-full bg-gradient-to-br from-violet-300 via-purple-500 to-fuchsia-400 p-[2px] shadow-[0_0_34px_rgba(139,92,246,0.22)]">
            <img
              src={user.avatar_url}
              alt={`${profileName}'s avatar`}
              className="h-24 w-24 rounded-full border-4 border-slate-900 object-cover sm:h-28 sm:w-28"
            />
          </div>
        </div>

        <div className="min-w-0 flex-1 text-center sm:text-left">
          <div className="flex flex-col items-center gap-1 sm:flex-row sm:items-baseline sm:gap-3">
            <h2 className="max-w-full truncate text-2xl font-semibold tracking-tight text-white">
              {profileName}
            </h2>
            <a
              href={profileUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${user.login}'s GitHub profile in a new tab`}
              className="rounded-sm text-sm text-violet-300 transition-colors hover:text-violet-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
            >
              @{user.login}
            </a>
          </div>

          {user.bio && (
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:mx-0">
              {user.bio}
            </p>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-400 sm:justify-start">
            {user.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-slate-500" aria-hidden="true" />
                {user.location}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays size={14} className="text-slate-500" aria-hidden="true" />
              Joined {formatDate(user.created_at)}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 divide-x divide-slate-800 border-t border-slate-800 bg-slate-950/30">
        {profileStats.map(({ label, value, Icon }) => (
          <div
            key={label}
            className="flex flex-col items-center justify-center gap-1.5 px-2 py-4 sm:flex-row sm:gap-2.5 sm:py-5"
          >
            <Icon size={16} className="text-violet-300" aria-hidden="true" />
            <div className="flex flex-col items-center gap-0.5 sm:flex-row sm:gap-2">
              <span className="text-sm font-semibold tabular-nums text-slate-100">
                {formatNumber(value)}
              </span>
              <span className="text-[11px] text-slate-500 sm:text-xs">{label}</span>
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  )
}

export default ProfileCard
