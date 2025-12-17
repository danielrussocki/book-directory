<script setup lang="ts">
import type { BookFilters } from '~/types/api'
/* components */
import ErrorMessage from '~/components/ErrorMessage.vue'
import Button from '~/components/Button.vue'
import Input from '~/components/Input.vue'
import Label from '~/components/Label.vue'
import Card from '~/components/Card.vue'
import Text from '~/components/Text.vue'

const route = useRoute()
const router = useRouter()

const books = useBooksStore()
const { filters } = storeToRefs(books)

const titleDraft = ref(filters.value.title)

const applyQuery = async (q: typeof route.query) => {
  books.hydrateFromRouteQuery(q)
  titleDraft.value = books.filters.title
  await books.search()
}

const syncUrl = async () => {
  await router.replace({ query: books.toRouteQuery() })
}

const runSearch = async () => {
  books.setFilters({ title: titleDraft.value }, { resetPage: true })
  await syncUrl()
}

const onFiltersUpdate = async (patch: Partial<BookFilters>, opts?: { resetPage?: boolean }) => {
  books.setFilters(patch, opts)
  await syncUrl()
}

const onPageChange = async (nextPage: number) => {
  books.setFilters({ page: nextPage }, { resetPage: false })
  await syncUrl()
}

watch(
  () => route.query,
  (q) => applyQuery(q),
  { deep: true, immediate: true, flush: "post" }
)
</script>

<template>
  <div class="flex flex-col gap-3">
    <Card>
      <h1 class="text-xl font-semibold mb-2">Dashboard</h1>
      <Text class="mb-4">
        Busca libros en Open Library. El campo principal es el <strong>título</strong>.
      </Text>

      <form class="flex gap-3 flex-wrap items-center justify-between" @submit.prevent="runSearch">
        <div style="flex: 3 1 360px;">
          <Label>Título</Label>
          <Input
            v-model="titleDraft"
            type="text"
            placeholder="Ej. Harry Potter"
          />
        </div>

        <div style="align-self: end; flex: 0 0 auto;">
          <Button type="submit" :disabled="books.loading">
            {{ books.loading ? 'Buscando…' : 'Buscar' }}
          </Button>
        </div>
      </form>
    </Card>

    <FiltersPanel
      :filters="filters"
      :loading="books.loading"
      @update="onFiltersUpdate"
    />

    <div class="card">
      <div class="flex gap-3 flex-wrap items-center justify-between" style="align-items:center; justify-content: space-between;">
        <div class="inline-flex items-center gap-2 py-2 px-4 rounded-full border border-solid border-gray-400 text-xs text-gray-500">
          <span>Resultados:</span>
          <span class="font-semibold">{{ books.numFound }}</span>
        </div>

        <PaginationControls
          :page="filters.page"
          :total-pages="books.totalPages"
          :disabled="books.loading"
          @change="onPageChange"
        />
      </div>

      <div style="height: 12px;"></div>

      <ErrorMessage v-if="books.error" class="mb-3">
        {{ books.error }}
      </ErrorMessage>

      <Text v-if="!books.loading && filters.title.trim() && books.results.length === 0 && !books.error">
        No hay resultados.
      </Text>

      <Text v-if="!filters.title.trim()">
        Escribe un título y presiona <strong>Buscar</strong>.
      </Text>

      <div v-if="books.results.length" class="grid grid-cols-4 md:grid-cols-6 glg:rid-cols-12 gap-4" style="margin-top: 12px;">
        <BookCard
          v-for="b in books.results"
          :key="b.key"
          :doc="b"
        />
      </div>

      <div style="height: 12px;"></div>

      <div v-if="books.results.length" class="flex gap-3 flex-wrap items-center justify-between">
        <div class="text-sm">
          Página <strong>{{ filters.page }}</strong> de <strong>{{ books.totalPages }}</strong>
        </div>

        <PaginationControls
          :page="filters.page"
          :total-pages="books.totalPages"
          :disabled="books.loading"
          @change="onPageChange"
        />
      </div>
    </div>
  </div>
</template>
