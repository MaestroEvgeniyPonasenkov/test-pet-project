export interface User {
  id: number
  name: string
  email: string
  created_at: string
}

export interface UserCreate {
  name: string
  email: string
}

export interface ApiError {
  detail: string
}
