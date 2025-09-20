import { vi } from 'vitest'

// Mock axios
vi.mock('@/api/http', () => ({
  http: {
    get: vi.fn(),
    post: vi.fn(),
    delete: vi.fn()
  }
}))

// Mock Pinia store
vi.mock('@/stores/users', () => ({
  useUsersStore: () => ({
    users: [],
    loading: false,
    error: null,
    fetchUsers: vi.fn(),
    createUser: vi.fn(),
    deleteUser: vi.fn()
  })
}))
