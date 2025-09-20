<template>
  <div class="text-center">
    <h1 class="text-4xl font-bold text-gray-800 mb-4">Welcome to Pet Project</h1>
    <p class="text-lg text-gray-600 mb-8">A full-stack application with FastAPI and Vue 3</p>
    <div class="space-x-4">
      <router-link 
        to="/items" 
        class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
      >
        View Items
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>
