<script setup lang="ts">
import type { OpenLibraryDoc } from '~/types/openlibrary'
/* components */
import Card from '~/components/Card.vue';
import Button from '~/components/Button.vue';

const props = defineProps<{ doc: OpenLibraryDoc }>()

const author = computed(() => props.doc.author_name?.[0] ?? '—')
const year = computed(() => props.doc.first_publish_year ?? '—')
const coverUrl = computed(() => {
  if (!props.doc.cover_i) return null
  return `https://covers.openlibrary.org/b/id/${props.doc.cover_i}-M.jpg`
})

const clickHandler = async (key: string) => {
  await navigateTo(key)
}
</script>

<template>
  <Card as-tag="article">
    <div class="flex flex-col gap-3">
      <div v-if="coverUrl">
        <img
          class="w-full h-60 object-cover rounded-lg"
          :src="coverUrl"
          alt=""
          loading="lazy"
        />
      </div>
      <div v-else>
        <div class="w-full h-60 bg-gray-300 rounded-lg" />
      </div>

      <div>
        <h3 class="mb-2 leading-normal font-medium text-lg">
          {{ doc.title }}
        </h3>

        <div class="text-xs text-gray-500 flex gap-2 flex-wrap">
          <span><strong>Autor:</strong> {{ author }}</span>
          <span><strong>Año:</strong> {{ year }}</span>
        </div>

        <div class="mt-2">
          <span class="inline-flex items-center gap-2 px-2 py-1 rounded-lg border border-solid border-gray-400 text-gray-500 text-xs"><code>{{ doc.key }}</code></span>
        </div>

        <div class="mt-2">
          <a :href="doc.key" class="inline-block py-2 px-4 rounded-lg border border-solid cursor-pointer font-semibold transition-all select-none">Detalles</a>
        </div>
      </div>
    </div>
  </Card>
</template>
