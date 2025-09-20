<template>
  <div>
    <h1 class="text-3xl font-bold text-gray-800 mb-6">Items</h1>
    
    <div v-if="loading" class="text-center py-8">
      <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      <p class="mt-2 text-gray-600">Loading items...</p>
    </div>

    <div v-else-if="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
      {{ error }}
    </div>

    <div v-else class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <div 
        v-for="item in items" 
        :key="item.id"
        class="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
      >
        <h3 class="text-xl font-semibold text-gray-800 mb-2">{{ item.name }}</h3>
        <p class="text-gray-600">{{ item.description }}</p>
        <div class="mt-4 text-sm text-gray-500">ID: {{ item.id }}</div>
      </div>
    </div>

    <div v-if="!loading && !error && items.length === 0" class="text-center py-8">
      <p class="text-gray-600">No items found</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useItemsStore } from '@/stores/items'

const itemsStore = useItemsStore()
const { items, loading, error, fetchItems } = itemsStore

onMounted(() => {
  fetchItems()
})
</script>
