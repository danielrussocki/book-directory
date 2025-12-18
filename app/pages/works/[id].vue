<script setup lang="ts">
  /* components */
  import Text from '~/components/Text.vue'

  const route = useRoute()

  console.log(route.params.id.replace("/works/"))
  const { data } = useFetch(`https://openlibrary.org/search.json?q=${route.params.id}&limit=1`)

  console.log(data)

  const coverUrl = computed(() => {
    if (!data.value.docs[0].cover_i) return undefined
    return `https://covers.openlibrary.org/b/id/${data.value.docs[0].cover_i}-M.jpg`
  })
</script>

<template>
  <div class="grid grid-cols-2 gap-10">
    <div>
      <h1 class="text-xl font-semibold leading-normal mb-4">{{ data.docs[0].title }}</h1>
      <img :src="coverUrl" class="w-60 h-80 object-cover" alt="">
    </div>
    <div class="flex flex-col">
      <div class="flex items-center gap-2">
        <Text class="font-semibold">Autor:</Text>
        <Text>{{ data.docs[0].author_name[0] }}</Text>
      </div>
      <div class="flex items-center gap-2">
        <Text class="font-semibold">Año de publicación:</Text>
        <Text>{{ data.docs[0].first_publish_year }}</Text>
      </div>
    </div>
  </div>
</template>