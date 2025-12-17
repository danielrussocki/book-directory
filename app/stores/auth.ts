type AuthState = {
  isAuthenticated: boolean
  email: string
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    isAuthenticated: false,
    email: '',
  }),

  actions: {
    login(email: string) {
      this.isAuthenticated = true
      this.email = email
    },
    logout() {
      this.isAuthenticated = false
      this.email = ''
    },
  },

  persist: true,
})
