<template>
  <div class="bg-white shadow sm:rounded-lg">
    <div class="px-4 py-5 sm:p-6">
      <h3 class="text-lg leading-6 font-medium text-gray-900 mb-4">Add New User</h3>

      <form @submit.prevent="handleSubmit" class="space-y-4">
        <div>
          <label for="name" class="block text-sm font-medium text-gray-700"> Name </label>
          <input
            id="name"
            v-model="form.name"
            type="text"
            required
            class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            :class="{ 'border-red-300': errors.name }"
            placeholder="Enter user name"
          />
          <p v-if="errors.name" class="mt-1 text-sm text-red-600">{{ errors.name }}</p>
        </div>

        <div>
          <label for="email" class="block text-sm font-medium text-gray-700"> Email </label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            required
            class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            :class="{ 'border-red-300': errors.email }"
            placeholder="Enter email address"
          />
          <p v-if="errors.email" class="mt-1 text-sm text-red-600">{{ errors.email }}</p>
        </div>

        <div class="flex items-center justify-between">
          <button
            type="submit"
            :disabled="loading"
            class="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span
              v-if="loading"
              class="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"
            ></span>
            {{ loading ? 'Adding...' : 'Add User' }}
          </button>
        </div>
      </form>

      <div
        v-if="successMessage"
        class="mt-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded"
      >
        {{ successMessage }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useUsersStore } from '@/stores/users'
import type { UserCreate } from '@/types'

const emit = defineEmits<{
  userCreated: []
}>()

const usersStore = useUsersStore()
const { createUser } = usersStore

const form = reactive<UserCreate>({
  name: '',
  email: ''
})

const errors = reactive({
  name: '',
  email: ''
})

const loading = ref(false)
const successMessage = ref('')

const validateForm = () => {
  errors.name = ''
  errors.email = ''

  if (!form.name.trim()) {
    errors.name = 'Name is required'
    return false
  }

  if (!form.email.trim()) {
    errors.email = 'Email is required'
    return false
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(form.email)) {
    errors.email = 'Please enter a valid email address'
    return false
  }

  return true
}

const handleSubmit = async () => {
  if (!validateForm()) return

  loading.value = true
  successMessage.value = ''

  try {
    await createUser({ ...form })
    form.name = ''
    form.email = ''
    successMessage.value = 'User created successfully!'
    emit('userCreated')

    setTimeout(() => {
      successMessage.value = ''
    }, 3000)
  } catch (error: any) {
    if (error.response?.status === 409) {
      errors.email = 'Email already exists'
    } else {
      errors.email = error.response?.data?.detail || 'Failed to create user'
    }
  } finally {
    loading.value = false
  }
}
</script>
