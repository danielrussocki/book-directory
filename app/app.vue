<script setup lang="ts">
  import Button from './components/Button.vue'
  
  const auth = useAuthStore()

  const onLogout = async () => {
    auth.logout()
    await navigateTo('/login')
  }
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <header class="sticky top-0 left-0 z-999 backdrop-blur-2xl bg-gray-100 border-b border-solid border-gray-200 py-3 px-5 flex items-center justify-between gap-3">
      <div class="flex items-center gap-2 tracking-tight">
        <h1 class="text-xl">Buscador de Libros</h1>
      </div>

      <div class="flex items-center gap-3 flex-wrap justify-end" v-if="auth.isAuthenticated">
        <span class="block text-xs text-gray-500">
          Sesión iniciada como: <strong>{{ auth.email }}</strong>
        </span>
        <Button severity="none" @click="onLogout">Cerrar sesión</Button>
      </div>
    </header>

    <main class="w-full px-5 py-10">
      <NuxtPage />
    </main>
  </div>
</template>
