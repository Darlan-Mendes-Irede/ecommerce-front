import { useAuthStore } from '@/stores/auth'

export function authenticatedGuard(router: any) {
  router.beforeEach((to: any, from: any, next: any) => {
    console.log(to, 'to')
    if (to.meta.auth) {
      if (useAuthStore().isAuth) {
        next()
      } else {
        next('/login')
      }
    } else {
      next()
    }
  })
}
