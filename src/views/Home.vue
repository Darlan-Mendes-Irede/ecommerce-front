<script lang="ts">
import { Product } from '@/model/product.model'
import ProductCard from '@/components/card/ProductCard.vue'
import { Cart } from '@/model/cart.model'
import CartItem from '@/components/card/CartItem.vue'
import { ProductRest } from '@/services/rest/product.rest'
export default {
  data() {
    return {
      cart: new Cart(),
      products: [],
    }
  },
  computed: {
    rest(): ProductRest {
      return new ProductRest()
    },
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
    goToDetail(product: Product) {
      const id = product.id
      this.$router.push({ path: `/products/${id}` })
    },
    getProducts() {
      const params = { page: 1, limit: 10 }
      this.rest.getAll(params).then((res) => {
        this.products = res.data.data.map((product: Product) => {
          return new Product(
            product.id,
            product.name,
            product.description,
            product.price,
            0,
            product.images,
          )
        })
        console.log(this.products, 'products')
      })
    },
  },
  components: { ProductCard, CartItem },
  mounted() {
    this.getProducts()
  },
}
</script>

<template>
  <main>
    <section class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
      <div v-for="product in products">
        <div>
          <ProductCard :product="product" @onClick="addItem" />
        </div>
      </div>
    </section>
  </main>
  <div>
    <h1>Carrinho</h1>
    <div v-if="cart.list.length > 0" class="flex flex-col gap-4">
      <div v-for="item in cart.list" :key="item.product.id">
        <CartItem :item="item" @decrementItem="decItem" @removeItem="removeItem" />
      </div>
    </div>
    <div
      v-else
      class="border border-slate-500 bg-slate-400 rounded-sm h-64 w-1/2 flex items-center justify-center"
    >
      <h1>{{ 'Não existe itens no carrinho. Vamos comprar?' }}</h1>
    </div>

    <p>total: {{ cart.getTotalPrice() }}</p>
  </div>
  <Button :label="'Primevue'" />
</template>
