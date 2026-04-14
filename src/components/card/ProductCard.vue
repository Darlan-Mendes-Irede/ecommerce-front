<template>
  <div class="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100 hover:border-amber-200">
    <!-- Image Container -->
    <div class="relative h-56 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
      <img 
        :src="mainImage" 
        :alt="product?.name"
        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" 
      />
      <div class="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
    </div>

    <!-- Content -->
    <div class="p-5 flex flex-col h-full">
      <!-- Product Name -->
      <h3 class="text-gray-900 font-bold text-lg mb-2 line-clamp-2 group-hover:text-amber-600 transition-colors">
        {{ product?.name }}
      </h3>

      <!-- Description -->
      <p class="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow leading-relaxed">
        {{ product?.description }}
      </p>

      <!-- Divider -->
      <div class="border-t border-gray-100 my-3"></div>

      <!-- Price -->
      <div class="mb-4">
        <span class="text-2xl font-bold text-gray-900">
          R$ {{ product?.price.toFixed(2).replace('.', ',') }}
        </span>
      </div>

      <!-- Button -->
      <button 
        @click="addItem(product!)"
        class="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 transform hover:scale-105 active:scale-95"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        <span>Adicionar</span>
      </button>
    </div>
  </div>
</template>

<script lang="ts">
import { Product } from '@/model/product.model'
import { defineComponent, type PropType } from 'vue'
export default defineComponent({
  props: {
    product: {
      type: Object as PropType<Product>,
    },
  },
  emits: ['onClick'],
  methods: {
    addItem(product: Product) {
      this.$emit('onClick', product)
    },
  },
  computed: {
    mainImage(): string {
      return this.product?.images.find((i) => i.isMain)?.url ?? 'https://picsum.photos/200'
    },
  },
})
</script>
