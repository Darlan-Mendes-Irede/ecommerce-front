<template>
  <button
    @click="toggle"
    class="relative p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 flex items-center gap-2"
  >
    <svg class="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
      />
    </svg>

    <span
      v-if="cartStore.items.length > 0"
      class="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
    >
      {{ cartStore.totalItems }}
    </span>
    <span class="text-gray-700 font-semibold hidden sm:inline">Carrinho</span>
  </button>

  <transition
    enter-active-class="transition ease-out duration-100"
    enter-from-class="transform opacity-0 scale-95"
    enter-to-class="transform opacity-100 scale-100"
    leave-active-class="transition ease-in duration-75"
    leave-from-class="transform opacity-100 scale-100"
    leave-to-class="transform opacity-0 scale-95"
  >
    <article
      v-if="show"
      class="absolute top-16 right-0 bg-white rounded-xl shadow-2xl w-full sm:w-96 max-h-96 overflow-hidden border border-gray-200 z-50"
    >
      <div class="bg-linear-to-r from-amber-500 to-amber-600 px-6 py-4">
        <div class="flex items-center justify-between">
          <h2 class="text-white font-bold text-lg">Seu Carrinho</h2>
          <button
            @click="toggle"
            class="text-white hover:bg-amber-700 p-1 rounded transition-colors"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>

      <div class="overflow-y-auto max-h-96">
        <div v-if="cartStore.existItems">
          <div
            v-for="item in cartStore.items"
            :key="item?.product?.id"
            class="border-b border-gray-100 hover:bg-gray-50 transition-colors"
          >
            <div class="p-4 flex gap-4">
              <div class="shrink-0">
                <img
                  :src="
                    item?.product?.images?.find((i) => i.isMain)?.url || 'https://picsum.photos/60'
                  "
                  :alt="item?.product?.name"
                  class="w-16 h-16 rounded-lg object-cover"
                />
              </div>

              <div class="flex-1 min-w-0">
                <h5 class="text-gray-900 font-semibold text-sm truncate">
                  {{ item?.product?.name }}
                </h5>
                <p class="text-amber-600 font-bold text-sm mt-1">
                  R$ {{ item?.product?.price.toFixed(2).replace('.', ',') }}
                </p>
              </div>

              <div class="flex items-center gap-2">
                <button
                  @click="decrement(item?.product?.id)"
                  class="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-1 px-2 rounded transition-colors"
                >
                  −
                </button>
                <span class="w-6 text-center font-semibold text-gray-900">{{
                  item?.quantity
                }}</span>
                <button
                  @click="add(item?.product)"
                  class="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-1 px-2 rounded transition-colors"
                >
                  +
                </button>
              </div>

              <button
                @click="removeItem(item?.product?.id)"
                class="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded transition-colors"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            </div>
          </div>

          <div class="bg-gray-50 px-6 py-4 border-t border-gray-200">
            <div class="flex justify-between items-center mb-4">
              <span class="text-gray-600 font-semibold">Total:</span>
              <span class="text-2xl font-bold text-amber-600">
                R$ {{ calculateTotal().toFixed(2).replace('.', ',') }}
              </span>
            </div>
            <button
              class="w-full bg-linear-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold py-3 rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95"
              @click="goToCheckout"
            >
              Ir para Checkout
            </button>
          </div>
        </div>

        <div v-else class="flex flex-col items-center justify-center py-12 px-6">
          <svg
            class="w-16 h-16 text-gray-300 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          <h3 class="text-gray-600 font-semibold mb-1">Carrinho Vazio</h3>
          <p class="text-gray-500 text-sm text-center">
            Adicione produtos para começar suas compras
          </p>
        </div>
      </div>
    </article>
  </transition>

  <div v-if="show" @click="toggle" class="fixed inset-0 z-40"></div>
</template>

<script lang="ts">
import type { Product } from '@/model/product.model'
import { useCartStore } from '@/stores/cart'
import { defineComponent } from 'vue'

export default defineComponent({
  setup() {
    const cartStore = useCartStore()
    return { cartStore }
  },
  data() {
    return {
      show: false,
    }
  },
  methods: {
    toggle() {
      this.show = !this.show
    },
    add(product: Product) {
      const item = { product, quantity: 1 }
      this.cartStore.addItem(item)
    },
    decrement(id: string) {
      this.cartStore.decrementItem(id)
    },
    removeItem(id: string) {
      this.cartStore.removeItem(id)
    },
    calculateTotal(): number {
      return this.cartStore.items.reduce((total, item) => {
        return total + (item?.product?.price || 0) * (item?.quantity || 0)
      }, 0)
    },
    goToCheckout() {
      this.$router.push('/checkout')
    },
  },
})
</script>
