import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'

export interface Item {
  id: number
  name: string
  description: string
}

export const useItemsStore = defineStore('items', () => {
  const items = ref<Item[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchItems = async () => {
    loading.value = true
    error.value = null
    
    try {
      const response = await axios.get('http://localhost:8000/items')
      items.value = response.data
    } catch (err) {
      error.value = 'Failed to fetch items'
      console.error('Error fetching items:', err)
    } finally {
      loading.value = false
    }
  }

  return {
    items,
    loading,
    error,
    fetchItems
  }
})
