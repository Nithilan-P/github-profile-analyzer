import { useEffect, useState } from 'react'
import { normalizeGitHubUsername } from '../utils/github.js'

const CACHE_DURATION = 10 * 60 * 1000
const CACHE_KEY_PREFIX = 'gitscope:github-profile:'

function readCache(username) {
  try {
    const cachedValue = window.localStorage.getItem(
      `${CACHE_KEY_PREFIX}${username.toLowerCase()}`,
    )
    if (!cachedValue) return null

    const cached = JSON.parse(cachedValue)
    if (
      !Number.isFinite(cached.expiresAt) ||
      cached.expiresAt <= Date.now() ||
      !cached.user ||
      !Array.isArray(cached.repos)
    ) {
      return null
    }

    return { user: cached.user, repos: cached.repos }
  } catch {
    return null
  }
}

function writeCache(username, user, repos) {
  try {
    window.localStorage.setItem(
      `${CACHE_KEY_PREFIX}${username.toLowerCase()}`,
      JSON.stringify({
        user,
        repos,
        expiresAt: Date.now() + CACHE_DURATION,
      }),
    )
  } catch {
    // The profile remains available even when browser storage is disabled or full.
  }
}

function getResponseError(response) {
  if (response.status === 404) return new Error('User not found')
  if (response.status === 403) {
    return new Error('GitHub API rate limit reached, try again later')
  }
  if (!response.ok) {
    return new Error(`GitHub API request failed (${response.status})`)
  }
  return null
}

function useGitHub(username, refreshKey = 0) {
  const [result, setResult] = useState({
    username: null,
    refreshKey: null,
    user: null,
    repos: [],
    error: null,
  })

  useEffect(() => {
    const normalizedUsername = normalizeGitHubUsername(username)
    if (!normalizedUsername) return undefined

    let active = true
    const controller = new AbortController()

    async function fetchProfile() {
      try {
        await Promise.resolve()
        if (!active) return

        const cached = readCache(normalizedUsername)
        if (cached) {
          setResult({
            username: normalizedUsername,
            refreshKey,
            ...cached,
            error: null,
          })
          return
        }

        const [userResponse, reposResponse] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(normalizedUsername)}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(normalizedUsername)}/repos?per_page=100&sort=updated`,
            { signal: controller.signal },
          ),
        ])

        const responseError =
          getResponseError(userResponse) || getResponseError(reposResponse)
        if (responseError) throw responseError

        const [user, repos] = await Promise.all([
          userResponse.json(),
          reposResponse.json(),
        ])

        if (!Array.isArray(repos)) {
          throw new Error('GitHub returned an unexpected repository response')
        }

        writeCache(normalizedUsername, user, repos)
        if (active) {
          setResult({ username: normalizedUsername, refreshKey, user, repos, error: null })
        }
      } catch (error) {
        if ((error && error.name === 'AbortError') || !active) return

        setResult({
          username: normalizedUsername,
          refreshKey,
          user: null,
          repos: [],
          error:
            error instanceof Error
              ? error.message
              : 'Unable to load this GitHub profile',
        })
      }
    }

    fetchProfile()

    return () => {
      active = false
      controller.abort()
    }
  }, [username, refreshKey])

  const normalizedUsername = normalizeGitHubUsername(username)
  const hasCurrentResult =
    Boolean(normalizedUsername) &&
    result.username === normalizedUsername &&
    result.refreshKey === refreshKey

  return {
    user: hasCurrentResult ? result.user : null,
    repos: hasCurrentResult ? result.repos : [],
    loading: Boolean(normalizedUsername) && !hasCurrentResult,
    error: hasCurrentResult ? result.error : null,
  }
}

export default useGitHub
