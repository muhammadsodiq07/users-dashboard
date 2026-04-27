import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { loginUser } from '@/api/auth.api'
import { useAuthStore } from '../store/authStore'
import type { LoginCredentials } from '../types/auth.types'

export function useLogin() {
  const { login } = useAuthStore()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (credentials: LoginCredentials) => loginUser(credentials),
    onSuccess: (user) => {
      login(user)
      toast.success(`Welcome back, ${user.firstName}!`)
      navigate('/', { replace: true })
    },
    onError: () => {
      toast.error('Invalid username or password')
    },
  })
}

export function useLogout() {
  const { logout } = useAuthStore()
  const navigate = useNavigate()

  return () => {
    logout()
    toast.success('Logged out successfully')
    navigate('/login', { replace: true })
  }
}
