<script setup lang="ts">
	type Props = {
		asTag?: string
	}

	const { asTag = "div" } = defineProps<Props>()

	const tag = ref<string>(asTag)
</script>

<template>
  <component :is="tag" class="border border-solid border-gray-200 rounded-2xl p-4 shadow-lg">
		<slot />
	</component>
</template>