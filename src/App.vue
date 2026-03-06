<script lang="ts">
import { Product } from './model/product.model'
import ProductCard from './components/card/ProductCard.vue'
import { Cart } from './model/cart.model'
import CartItem from './components/card/CartItem.vue'
export default {
  data() {
    return {
      cart: new Cart(),
      products: [
        new Product('1', 'Guitarra', '22 trastes', 200, 0.05),
        new Product('2', 'Guitarra2', '22 trastes', 200, 0.05),
      ],
    }
  },
  methods: {
    addItem(item: Product) {
      this.cart.addItem(item)
    },
    decItem(item: Product) {
      this.cart.decrementItem(item)
    },
    removeItem(item: Product) {
      this.cart.removeItem(item)
    },
  },
  components: { ProductCard, CartItem },
}
</script>

<template>
  <main>
    <div v-for="product in products">
      <ProductCard :product="product" @onClick="addItem" />
    </div>
  </main>
  <div>
    <h1>Carrinho</h1>
    <div v-for="item in cart.list" :key="item.product.id">
      <CartItem :item="item" @decrementItem="decItem" @removeItem="removeItem" />
    </div>
    <p>total: {{ cart.getTotalPrice() }}</p>
  </div>
</template>
