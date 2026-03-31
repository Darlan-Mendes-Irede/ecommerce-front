<template>
  <main class="flex flex-col items-center justify-center w-screen h-screen">
    <form class="flex flex-col max-w-[400px] border p-8" @submit.prevent="register">
      <header>{{ 'Faça seu registro' }}</header>
      <label class="flex flex-col gap-2">
        name
        <InputText v-model="form.name" />
        <Error :value="v$.form" field="name" />
      </label>
      <label class="flex flex-col gap-2">
        email
        <InputText v-model="form.email" />
        <Error :value="v$.form" field="email" />
      </label>
      <label class="flex flex-col gap-2">
        password
        <Password v-model="form.password" :feedback="false" toggleMask />
        <Error :value="v$.form" field="password" />
      </label>
      <label class="flex flex-col gap-2">
        confirmPassword
        <Password v-model="form.confirmPassword" :feedback="false" toggleMask />
        <Error :value="v$.form" field="confirmPassword" />
      </label>
      <Button type="submit" :label="'Register'" :loading="loading" />
    </form>
  </main>
</template>
<script lang="ts">
import RegisterForm from '@/model/register.model'
import { RegisterRest } from '@/services/rest/register.rest'
import useVuelidate from '@vuelidate/core'
import { email, maxLength, minLength, minValue, required, sameAs } from '@vuelidate/validators'
import { defineComponent } from 'vue'
import Error from '@/components/Error.vue'
import { useAuthStore } from '@/stores/auth'
export default defineComponent({
  components: { Error },
  data() {
    return {
      form: new RegisterForm(),
      rest: new RegisterRest(),
      loading: false,
    }
  },
  setup() {
    const authStore = useAuthStore()
    return {
      authStore,
      v$: useVuelidate(),
    }
  },
  validations() {
    return {
      form: {
        name: { required, minLength: minLength(2), maxLength: maxLength(100) },
        email: { required, email },
        password: { required, minLength: minLength(8), maxLength: maxLength(72) },
        confirmPassword: { required, sameAs: sameAs(this.form.password) },
      },
    }
  },
  methods: {
    register() {
      this.v$.$validate()
      console.log(this.v$, 'vuelidate')
      if (this.v$.$invalid) return
      const body = {
        name: this.form.name,
        email: this.form.email,
        password: this.form.password,
      }
      this.loading = true
      this.rest
        .registerUser(body)
        .then((res) => {
          console.log(res, 'res')
          this.authStore.setUser(res.user)
          this.authStore.setAccessToken(res.tokens.accessToken)
          this.authStore.setRefreshToken(res.tokens.refressToken)
          console.log(this.authStore, 'auth')
          if (this.authStore.user.role === 'CUSTOMER') {
            this.$router.push({ path: 'history' })
          }
          if (this.authStore.user.role === 'ADMIN') {
            this.$router.push({ path: 'admin' })
          }
        })
        .catch(() => {})
        .finally(() => {
          this.loading = false
        })
    },
  },
})
</script>
