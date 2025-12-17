<script setup lang="ts">
	const model = defineModel()
</script>

<template>
  <select v-model="model" class="w-full py-2 px-4 rounded-lg border border-solid border-gray-200 outline-none focus:border-black/50 shadow-xs">
    <slot />
  </select>
</template>