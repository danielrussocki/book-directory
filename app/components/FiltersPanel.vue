<script setup lang="ts">
import type { BookFilters } from '~/types/openlibrary'
/* components */
import Button from '~/components/Button.vue';
import Select from '~/components/Select.vue'
import Label from '~/components/Label.vue';
import Input from '~/components/Input.vue';
import Card from '~/components/Card.vue'
import Row from '~/components/Row.vue';

const props = defineProps<{
  filters: BookFilters
  loading?: boolean
}>()

const emit = defineEmits<{
  (e: 'update', patch: Partial<BookFilters>, opts?: { resetPage?: boolean }): void
}>()

const author = computed({
  get: () => props.filters.author,
  set: (v: string) => emit('update', { author: v }, { resetPage: true }),
})

const year = computed({
  get: () => props.filters.year,
  set: (v: string) => emit('update', { year: v }, { resetPage: true }),
})

const lang = computed({
  get: () => props.filters.lang,
  set: (v: string) => emit('update', { lang: v }, { resetPage: true }),
})

const sort = computed({
  get: () => props.filters.sort,
  set: (v: BookFilters['sort']) => emit('update', { sort: v }, { resetPage: true }),
})

const limit = computed({
  get: () => props.filters.limit,
  set: (v: number) => emit('update', { limit: v }, { resetPage: false }), // keep page (could also reset)
})

const clear = () => {
  emit('update', { author: '', year: '', lang: '', sort: '' }, { resetPage: true })
}
</script>

<template>
  <Card>
    <Row class="items-end">
      <div>
        <Label>Autor</Label>
        <Input v-model="author" type="text" placeholder="Ej. Rowling" :disabled="loading" />
      </div>

      <div>
        <Label>Año (first publish)</Label>
        <Input v-model="year" type="text" placeholder="Ej. 1997" :disabled="loading" />
      </div>

      <div>
        <label>Idioma (preferencia)</label>
        <Select v-model="lang" :disabled="loading">
          <option value="">Cualquiera</option>
          <option value="es">Español</option>
          <option value="en">English</option>
          <option value="fr">Français</option>
          <option value="de">Deutsch</option>
          <option value="pt">Português</option>
          <option value="it">Italiano</option>
        </Select>
      </div>

      <div>
        <label>Ordenación</label>
        <Select v-model="sort" :disabled="loading">
          <option value="">Relevancia</option>
          <option value="new">Más nuevos</option>
          <option value="old">Más antiguos</option>
          <option value="random">Random</option>
          <option value="key">Key</option>
        </Select>
      </div>

      <div style="flex: 0 0 180px;">
        <label>Resultados por página</label>
        <Select v-model.number="limit" :disabled="loading">
          <option :value="10">10</option>
          <option :value="20">20</option>
          <option :value="50">50</option>
        </Select>
      </div>

      <div style="flex: 0 0 auto;">
        <Button severity="none" type="button" @click="clear" :disabled="loading">
          Limpiar filtros
        </Button>
      </div>
    </Row>

    <Text class="mt-3 text-xs">
      Nota: el filtro de idioma usa el parámetro <code>lang</code> (preferencia) y el año filtra por <code>first_publish_year</code>.
    </Text>
  </Card>
</template>
