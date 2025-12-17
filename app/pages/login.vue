<script setup lang="ts">
/* components */
import ErrorMessage from '~/components/ErrorMessage.vue'
import Button from '~/components/Button.vue'
import Input from '~/components/Input.vue'
import Label from '~/components/Label.vue'
import Form from '~/components/Form.vue'
import Card from '~/components/Card.vue'
import Text from '~/components/Text.vue'

const auth = useAuthStore()

const email = ref('')
const password = ref('')

const error = ref<string | null>(null)

const onSubmit = async () => {
  error.value = null

  if (!email.value.trim()) {
    error.value = 'El email es obligatorio.'
    return
  }

	if (!password.value.trim()) {
		error.value = "La contraseña es obligatoria."
		return
	}

  // Login falso: cualquier credencial es válida.
  auth.login(email.value.trim())

  await navigateTo('/dashboard')
}
</script>

<template>
  <Card class="max-w-130 mt-10 mx-auto">
    <h1 class="mb-2 text-xl">Login</h1>

    <Text class="mb-4">
      Cualquier credencial es válida.
    </Text>

    <Form @submit.prevent="onSubmit">
      <div>
        <Label>Email</Label>
        <Input v-model="email" type="email" placeholder="example@mail.com" autocomplete="username" />
      </div>

      <div>
        <Label>Password</Label>
        <Input v-model="password" type="password" placeholder="••••••••" autocomplete="current-password" />
      </div>

      <ErrorMessage v-if="error">{{ error }}</ErrorMessage>

      <Button type="submit">Iniciar sesión</Button>
    </Form>
  </Card>
</template>
