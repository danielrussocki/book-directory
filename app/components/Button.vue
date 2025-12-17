<script setup lang="ts">
	type Props = {
		severity?: "primary" | "none"
	}

	const { severity = "primary" } = defineProps<Props>()
</script>

<template>
	<button class="py-2 px-4 rounded-lg border border-solid cursor-pointer font-semibold transition-all select-none" :class="{ 'bg-blue-500 hover:bg-blue-600 border-blue-600 text-white': severity === 'primary', 'bg-white/80 border-gray-400 text-gray-500': severity === 'none' }">
		<slot />
	</button>
</template>