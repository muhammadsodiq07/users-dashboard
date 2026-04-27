import { apiClient } from '@/lib/axios'
import type { User, UsersResponse } from '@/features/users/types'

export interface FetchUsersParams {
  limit?: number
  skip?: number
  q?: string
}

export interface CreateUserDto {
  firstName: string
  lastName: string
  email: string
  phone: string
  age: number
  gender: 'male' | 'female'
  username: string
  password: string
  department?: string
  role?: string
}

export type UpdateUserDto = Partial<Omit<CreateUserDto, 'username' | 'password'>>

export async function fetchUsers(params: FetchUsersParams): Promise<UsersResponse> {
  const { q, limit = 10, skip = 0 } = params
  if (q && q.trim()) {
    const { data } = await apiClient.get<UsersResponse>('/users/search', {
      params: { q: q.trim(), limit, skip },
    })
    return data
  }
  const { data } = await apiClient.get<UsersResponse>('/users', {
    params: { limit, skip },
  })
  return data
}

export async function fetchUser(id: number): Promise<User> {
  const { data } = await apiClient.get<User>(`/users/${id}`)
  return data
}

export async function fetchAllUsersForStats(): Promise<UsersResponse> {
  const { data } = await apiClient.get<UsersResponse>('/users', {
    params: { limit: 0, skip: 0, select: 'id,gender,company,age' },
  })
  return data
}

export async function createUser(dto: CreateUserDto): Promise<User> {
  const { data } = await apiClient.post<User>('/users/add', dto)
  return data
}

export async function updateUser(id: number, dto: UpdateUserDto): Promise<User> {
  const { data } = await apiClient.put<User>(`/users/${id}`, dto)
  return data
}

export async function deleteUser(id: number): Promise<{ id: number; isDeleted: boolean }> {
  const { data } = await apiClient.delete(`/users/${id}`)
  return data
}
