import { useAuthStore } from '@/stores/auth'

export function authorizedGuard(router: any) {
  router.beforeEach((to: any, from: any, next: any) => {
    console.log(to, 'to authorized')
    if (to.meta?.role?.length > 0) {
      console.log(useAuthStore().getRole, 'role')
      console.log(to.meta.role.includes(useAuthStore().getRole), 'role validation')
      if (to.meta.role.includes(useAuthStore().getRole)) {
        console.log('authorized')
        next()
      } else {
        next('/')
      }
    } else {
      next()
    }
  })
}
