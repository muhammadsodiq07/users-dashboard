import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { createUser, updateUser, deleteUser } from '@/api/users.api'
import type { CreateUserDto, UpdateUserDto } from '@/api/users.api'
import type { UsersResponse, User } from '../types'

export function useCreateUser(onSuccess?: () => void) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (dto: CreateUserDto) => createUser(dto),
    onSuccess: (newUser) => {
      toast.success(`${newUser.firstName} ${newUser.lastName} created successfully`)

      // DummyJSON simulates creation but doesn't persist — the user won't
      // appear in subsequent GET /users responses. So we insert optimistically
      // into every cached list page (typically just the active one).
      queryClient.setQueriesData<UsersResponse>(
        { queryKey: ['users'] },
        (old) => {
          if (!old || !Array.isArray(old.users)) return old
          // Prepend to the current page so it's immediately visible
          return {
            ...old,
            users: [newUser, ...old.users],
            total: old.total + 1,
          }
        }
      )

      onSuccess?.()
    },
    onError: () => {
      toast.error('Failed to create user')
    },
  })
}

export function useUpdateUser(onSuccess?: () => void) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, dto }: { id: number; dto: UpdateUserDto }) => updateUser(id, dto),
    onSuccess: (updatedUser) => {
      toast.success(`${updatedUser.firstName} ${updatedUser.lastName} updated successfully`)

      // Patch every cached list that contains this user
      queryClient.setQueriesData<UsersResponse>(
        { queryKey: ['users'] },
        (old) => {
          if (!old || !Array.isArray(old.users)) return old
          return {
            ...old,
            users: old.users.map((u: User) =>
              u.id === updatedUser.id ? { ...u, ...updatedUser } : u
            ),
          }
        }
      )

      // Also update single-user cache
      queryClient.setQueryData(['users', updatedUser.id], updatedUser)

      onSuccess?.()
    },
    onError: () => {
      toast.error('Failed to update user')
    },
  })
}

export function useDeleteUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: number) => deleteUser(id),
    onSuccess: (_, deletedId) => {
      toast.success('User deleted')

      // Optimistic remove from every cached list
      queryClient.setQueriesData<UsersResponse>(
        { queryKey: ['users'] },
        (old) => {
          if (!old || !Array.isArray(old.users)) return old
          return {
            ...old,
            users: old.users.filter((u: User) => u.id !== deletedId),
            total: old.total - 1,
          }
        }
      )
    },
    onError: () => {
      toast.error('Failed to delete user')
    },
  })
}
