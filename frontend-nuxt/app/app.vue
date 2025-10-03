<template>
  <div class="min-h-screen bg-gray-100">
    <header class="bg-blue-600 text-white p-4 text-xl font-bold">
      Product Web App
    </header>

    <main class="max-w-2xl mx-auto mt-6 bg-white rounded-lg shadow p-6">
      <h2 class="text-2xl font-semibold mb-4">Products</h2>

      <ul>
        <li
          v-for="p in products"
          :key="p.id"
          class="border-b last:border-none py-2"
        >
          {{ p.name }} – ${{ p.price }}
        </li>
      </ul>
    </main>
  </div>
</template>

<script setup lang="ts">
interface Product {
  id: number
  name: string
  price: number
}

const config = useRuntimeConfig()
const { data: products } = await useFetch<Product[]>(`${config.public.apiBase}/products`)
</script>
