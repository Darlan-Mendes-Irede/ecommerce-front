<template>
  <h1>Items do Pedido</h1>
  <!-- Caso exista items -->
  <div v-if="cartStore.existItems" class="flex flex-col gap-2">
    <div v-for="item in cartStore.items" class="border p-4 rounded-md shadow">
      <h1>{{ item.product.name }}</h1>
      <p>Quantidade: {{ item.quantity }}</p>
    </div>
  </div>
  <div>
    <!-- Caso não exista -->
    Não existe
  </div>
  <div>
    <Button :label="'Retornar '" @click="goBack()" variant="text" />
    <Button :label="'Finalizar Pedido'" @click="finish" :disabled="!cartStore.existItems" />
  </div>
</template>
<script lang="ts">
import { useCartStore } from '@/stores/cart'
import { defineComponent } from 'vue'
export default defineComponent({
  setup() {
    return {
      cartStore: useCartStore(),
    }
  },
  props: {
    previous: {
      type: Function,
      required: true,
    },
  },
  emits: ['onFinish'],
  methods: {
    goBack() {
      this.previous('1')
    },
    finish() {
      this.$emit('onFinish')
    },
  },
})
</script>
