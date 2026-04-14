<template>
  <h1>{{ `Olá` + authStore.getUser.name }}</h1 @click="toggle">
  <Menu :model="items" :popup="true" ref="menu" />
</template>
<script lang="ts">
import { defineComponent } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { Menu } from 'primevue'
export default defineComponent({
  data() {
    return {
      showMenu: false,
      items: [
        {
          label: 'Settings',
          icon: 'pi pi-cog',
        },
        {
          label: 'Logout',
          icon: 'pi pi-sign-out',
          command: () => {},
        },
      ],
    }
  },
  setup() {
    const authStore = useAuthStore()
    return {
      authStore,
    }
  },
  methods: {
    toggle(event: Event) {
      ;(this.$refs.menu as any).toggle(event)
    },
  },
  components: { Menu },
})
</script>
