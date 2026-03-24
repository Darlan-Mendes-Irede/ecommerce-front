export function authenticatedGuard(router: any) {
  router.beforeEach((to: any, from: any, next: any) => {
    next()
  })
}
