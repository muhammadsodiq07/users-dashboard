import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { UserFilters } from '../types'

const DEFAULT_LIMIT = 10

export function useUserFilters() {
  const [searchParams, setSearchParams] = useSearchParams()

  const filters: UserFilters = useMemo(
    () => ({
      q: searchParams.get('q') ?? '',
      department: searchParams.get('dept') ?? '',
      gender: searchParams.get('gender') ?? '',
      ageMin: searchParams.get('ageMin') ?? '',
      ageMax: searchParams.get('ageMax') ?? '',
      page: Number(searchParams.get('page') ?? '1'),
      limit: Number(searchParams.get('limit') ?? String(DEFAULT_LIMIT)),
    }),
    [searchParams]
  )

  const setFilter = useCallback(
    (key: keyof UserFilters, value: string | number) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev)
        const urlKey = key === 'department' ? 'dept' : key
        if (value === '' || value === 0) {
          next.delete(urlKey)
        } else {
          next.set(urlKey, String(value))
        }
        // reset page on any filter change (but not when setting page itself)
        if (key !== 'page') next.set('page', '1')
        return next
      })
    },
    [setSearchParams]
  )

  // Atomic: update limit AND reset page in ONE setSearchParams call.
  // Two sequential setFilter('limit', x) + setFilter('page', 1) calls race —
  // the second callback reads stale prev state and loses the limit change.
  const setLimit = useCallback(
    (newLimit: number) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev)
        next.set('limit', String(newLimit))
        next.set('page', '1')
        return next
      })
    },
    [setSearchParams]
  )

  const clearFilters = useCallback(() => {
    setSearchParams((prev) => {
      const next = new URLSearchParams()
      const limit = prev.get('limit')
      if (limit) next.set('limit', limit)
      return next
    })
  }, [setSearchParams])

  const hasActiveFilters = useMemo(
    () =>
      !!(filters.q || filters.department || filters.gender || filters.ageMin || filters.ageMax),
    [filters]
  )

  const skip = (filters.page - 1) * filters.limit

  return { filters, setFilter, setLimit, clearFilters, hasActiveFilters, skip }
}
