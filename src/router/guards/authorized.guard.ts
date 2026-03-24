export function authorizedGuard(router: any) {
  router.beforeEach((to: any, from: any, next: any) => {
    next()
  })
}
