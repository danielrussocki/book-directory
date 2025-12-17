<script setup lang="ts">
  import Button from '~/components/Button.vue';

const props = defineProps<{
  page: number
  totalPages: number
  disabled?: boolean
}>()

const emit = defineEmits<{
  (e: 'change', page: number): void
}>()

const canPrev = computed(() => props.page > 1)
const canNext = computed(() => props.page < props.totalPages)

const prev = () => canPrev.value && emit('change', props.page - 1)
const next = () => canNext.value && emit('change', props.page + 1)
</script>

<template>
  <div class="flex items-center gap-2 flex-wrap">
    <Button type="button" @click="prev" :disabled="disabled || !canPrev">
      ← Anterior
    </Button>

    <span class="text-xs text-gray-500">
      Página <strong>{{ page }}</strong> / <strong>{{ totalPages }}</strong>
    </span>

    <Button type="button" @click="next" :disabled="disabled || !canNext">
      Siguiente →
    </Button>
  </div>
</template>
