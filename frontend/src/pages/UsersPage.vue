<template>
  <div class="px-4 py-6 sm:px-0">
    <div class="mb-8">
      <h2 class="text-2xl font-bold text-gray-900 mb-6">Users Management</h2>

      <!-- User Form -->
      <UserForm @user-created="handleUserCreated" />
    </div>

    <!-- Users Table -->
    <div class="bg-white shadow overflow-hidden sm:rounded-md">
      <div class="px-4 py-5 sm:p-6">
        <h3 class="text-lg leading-6 font-medium text-gray-900 mb-4">Users List</h3>

        <div v-if="loading" class="text-center py-8">
          <div
            class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"
          ></div>
          <p class="mt-2 text-gray-600">Loading users...</p>
        </div>

        <div
          v-else-if="error"
          class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4"
        >
          {{ error }}
        </div>

        <div v-else>
          <UserTable :users="users" @user-deleted="handleUserDeleted" :loading="loading" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useUsersStore } from '@/stores/users'
import UserForm from '@/components/UserForm.vue'
import UserTable from '@/components/UserTable.vue'

const usersStore = useUsersStore()
const { users, loading, error, fetchUsers } = usersStore

onMounted(() => {
  fetchUsers()
})

const handleUserCreated = () => {
  fetchUsers()
}

const handleUserDeleted = () => {
  fetchUsers()
}
</script>
