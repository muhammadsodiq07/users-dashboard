import { apiClient } from '@/lib/axios'
import type { AuthUser, LoginCredentials } from '@/features/auth/types/auth.types'

export async function loginUser(credentials: LoginCredentials): Promise<AuthUser> {
  const { data } = await apiClient.post<AuthUser>('/auth/login', {
    ...credentials,
    expiresInMins: 30,
  })
  return data
}

export async function refreshToken(refreshToken: string): Promise<{ accessToken: string; refreshToken: string }> {
  const { data } = await apiClient.post('/auth/refresh', {
    refreshToken,
    expiresInMins: 30,
  })
  return data
}
