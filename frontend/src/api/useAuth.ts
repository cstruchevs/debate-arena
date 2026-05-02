import { useMutation } from '@tanstack/react-query'
import axios from 'axios'
import { loginUser, registerUser } from './auth'
import { useAuthStore } from '../store/authStore'

function extractErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message
    if (Array.isArray(message)) return message[0]
    if (typeof message === 'string') return message
  }
  return 'Something went wrong'
}

export function useRegister() {
  const setUser = useAuthStore((state) => state.setUser)

  return useMutation({
    mutationFn: ({ nickname, password }: { nickname: string; password: string }) =>
      registerUser(nickname, password),
    onSuccess: (data) => {
      setUser({ id: data.id, nickname: data.nickname }, data.access_token)
    },
    onError: (error) => extractErrorMessage(error),
  })
}

export function useLogin() {
  const setUser = useAuthStore((state) => state.setUser)

  return useMutation({
    mutationFn: ({ nickname, password }: { nickname: string; password: string }) =>
      loginUser(nickname, password),
    onSuccess: (data) => {
      setUser({ id: data.id, nickname: data.nickname }, data.access_token)
    },
    onError: (error) => extractErrorMessage(error),
  })
}
