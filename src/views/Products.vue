<template>
  <main class="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
    <!-- Header -->
    <header class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 class="text-4xl font-bold text-gray-900">Nossos Produtos</h1>
        <p class="text-gray-600 mt-2">Explore nossa coleção exclusiva</p>
      </div>
    </header>

    <!-- Loading State -->
    <div v-if="loading.products" class="flex items-center justify-center min-h-96">
      <div class="text-center">
        <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-4 border-amber-500"></div>
        <p class="mt-4 text-gray-600 font-medium">Carregando produtos...</p>
      </div>
    </div>

    <!-- Content -->
    <div v-else class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Empty State -->
      <div v-if="products.length === 0" class="text-center py-16">
        <svg class="mx-auto h-16 w-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
        <h3 class="mt-4 text-lg font-medium text-gray-900">Nenhum produto disponível</h3>
        <p class="mt-2 text-gray-500">Volte mais tarde para conferir nossa coleção</p>
      </div>

      <!-- Products Grid -->
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div v-for="product in products" :key="product.id">
          <ProductCard :product="product" @on-click="addToCart" />
        </div>
      </div>
    </div>
  </main>
</template>

<script lang="ts">
import ProductCard from '@/components/card/ProductCard.vue'
import type { Product } from '@/model/product.model'
import { QueryParams } from '@/model/queryParams'
import { ProductRest } from '@/services/rest/product.rest'
import { useCartStore } from '@/stores/cart'
import { defineComponent } from 'vue'

export default defineComponent({
  data() {
    return {
      rest: new ProductRest(),
      params: new QueryParams(),
      products: [] as Product[],
      loading: { products: false },
    }
  },
  methods: {
    getAllProducts() {
      this.loading.products = true
      this.rest
        .getAll(this.params)
        .then((res) => {
          console.log(res, 'res')
          this.products = res.data
          console.log(this.products, 'products')
          this.params.page = res.data.page
          this.params.limit = res.data.limit
        })
        .finally(() => (this.loading.products = false))
    },
    addToCart(product: Product) {
      const item = { product, quantity: 1 }
      console.log(product, 'product from card')
      this.cartStore.addItem(item)
    },
  },
  mounted() {
    this.getAllProducts()
  },
  components: { ProductCard },
  setup() {
    const cartStore = useCartStore()
    return {
      cartStore,
    }
  },
})
</script>
