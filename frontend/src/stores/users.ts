import { defineStore } from 'pinia'
import { ref } from 'vue'
import { http } from '@/api/http'
import type { User, UserCreate } from '@/types'

export const useUsersStore = defineStore('users', () => {
  const users = ref<User[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchUsers = async () => {
    loading.value = true
    error.value = null

    try {
      console.log('Fetching users...')
      const response = await http.get('/users')
      console.log('Users response:', response.data)
      users.value = response.data
      console.log('Users in store:', users.value)
    } catch (err: any) {
      error.value = err.response?.data?.detail || 'Failed to fetch users'
      console.error('Error fetching users:', err)
    } finally {
      loading.value = false
    }
  }

  const createUser = async (userData: UserCreate) => {
    loading.value = true
    error.value = null

    try {
      const response = await http.post('/users', userData)
      users.value.push(response.data)
      return response.data
    } catch (err: any) {
      error.value = err.response?.data?.detail || 'Failed to create user'
      console.error('Error creating user:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  const deleteUser = async (id: number) => {
    loading.value = true
    error.value = null

    try {
      await http.delete(`/users/${id}`)
      users.value = users.value.filter((user) => user.id !== id)
    } catch (err: any) {
      error.value = err.response?.data?.detail || 'Failed to delete user'
      console.error('Error deleting user:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    users,
    loading,
    error,
    fetchUsers,
    createUser,
    deleteUser
  }
})
