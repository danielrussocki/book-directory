export default defineNuxtRouteMiddleware((to) => {
  const auth = useAuthStore()

  const isLogin = to.path === '/login'
  const isDashboard = to.path.startsWith('/dashboard')

  if (isDashboard && !auth.isAuthenticated) {
    return navigateTo('/login')
  }

  if (isLogin && auth.isAuthenticated) {
    return navigateTo('/dashboard')
  }
})
