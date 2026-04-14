<template>
  <div class="flex flex-col min-h-screen">
    <Menubar :model="items">
      <template #end>
        <div class="flex items-center gap-2">
          <CartComponent />
          <UserMenu v-if="authStore" />
          <Button :label="'Entrar'" @click="goToLogin" v-else />
        </div>
      </template>
    </Menubar>
    <div class="flex-1">
      <RouterView />
    </div>
  </div>
</template>
<script lang="ts">
import { Menubar } from 'primevue'
import UserMenu from '@/components/usermenu/index.vue'
import { defineComponent } from 'vue'
import { useAuthStore } from '@/stores/auth'
import CartComponent from '@/components/cart/index.vue'
export default defineComponent({
  data() {
    return {
      items: [
        {
          label: 'Home',
          value: 'home',
          command: () => this.$router.push('/'),
        },
        {
          label: 'Produtos',
          value: 'products',
          command: () => this.$router.push('/products'),
        },
      ],
    }
  },
  components: { Menubar, UserMenu, CartComponent },
  setup() {
    const authStore = useAuthStore()
    return { authStore }
  },
  methods: {
    goToLogin() {
      this.$router.push('/login')
    },
  },
})
</script>
