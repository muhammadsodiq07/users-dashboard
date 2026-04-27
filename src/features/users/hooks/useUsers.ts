import { useQuery } from '@tanstack/react-query'
import { fetchUsers, fetchAllUsersForStats } from '@/api/users.api'
import type { UserFilters } from '../types'
import { computeStats } from '../utils'

export function useUsers(filters: UserFilters, skip: number) {
  return useQuery({
    queryKey: ['users', filters.q, filters.limit, skip],
    queryFn: () =>
      fetchUsers({
        q: filters.q,
        limit: filters.limit,
        skip,
      }),
    placeholderData: (prev) => prev,
  })
}

export function useUserStats() {
  return useQuery({
    queryKey: ['users', 'stats'],
    queryFn: fetchAllUsersForStats,
    select: (data) => computeStats(data.users),
    staleTime: 1000 * 60 * 10,
  })
}
