import { apiClient } from './client'

interface AuthResponse {
  access_token: string
  id: string
  nickname: string
}

export async function registerUser(nickname: string, password: string): Promise<AuthResponse> {
  const response = await apiClient.post<AuthResponse>('/auth/register', { nickname, password })
  return response.data
}

export async function loginUser(nickname: string, password: string): Promise<AuthResponse> {
  const response = await apiClient.post<AuthResponse>('/auth/login', { nickname, password })
  return response.data
}
