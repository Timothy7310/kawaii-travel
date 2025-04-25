<template>
  <ul
    class="p-5 border border-gray-400 rounded-2xl w-full max-w-2xl flex flex-col gap-6 items-center"
  >
    <li v-for="item in items" :key="item.id">
      <RouterLink :to="item.url" class="text-2xl font-medium underline">
        {{ item.title }}
      </RouterLink>
    </li>
  </ul>
</template>

<script setup lang="ts">
// name: 'BaseList'

defineProps<{ items: { title: string; url: string; id: number }[] }>();
</script>
