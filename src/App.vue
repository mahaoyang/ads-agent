<script setup>
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
    <div class="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full">
      <h1 class="text-4xl font-bold text-gray-800 mb-4 text-center">
        Vite + Vue 3
      </h1>
      <div class="mb-6">
        <h2 class="text-2xl font-semibold text-gray-700 mb-2 text-center">
          Tailwind CSS 4
        </h2>
        <p class="text-gray-600 text-center">
          With Hono Backend
        </p>
      </div>

      <div class="flex flex-col items-center space-y-4">
        <button
          @click="count++"
          class="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
        >
          Count is {{ count }}
        </button>

        <p class="text-gray-600 text-sm text-center">
          Edit <code class="bg-gray-100 px-2 py-1 rounded">src/App.vue</code> to test HMR
        </p>
      </div>

      <div class="mt-8 pt-6 border-t border-gray-200">
        <p class="text-gray-600 text-center text-sm">
          Stack: Vite + Vue 3 + Tailwind CSS 4 + Hono
        </p>
        <p class="text-gray-500 text-center text-xs mt-2">
          Package Manager: Bun
        </p>
      </div>
    </div>
  </div>
</template>
