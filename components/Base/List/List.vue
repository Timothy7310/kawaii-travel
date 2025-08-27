<template>
  <ul
    class="p-5 border-2 border-gray-400 dark:border-gray-400 rounded-2xl w-full max-w-2xl flex flex-col gap-10 items-center"
  >
    <template v-for="item in items" :key="item.id">
      <li
        v-if="item.show"
        class="w-full relative last:after:hidden after:w-full after:h-0.5 after:bg-gradient-to-r after:from-gray-400 after:to-cyan-600 dark:after:from-gray-500 dark:after:to-cyan-900 text-center after:-bottom-5 after:left-0 after:absolute"
      >
        <NuxtLink
          :to="item.url"
          class="text-2xl tab:text-3xl underline underline-offset-2"
        >
          {{ item.title }}
        </NuxtLink>
      </li>
    </template>
  </ul>
</template>

<script setup lang="ts">
// name: 'BaseList'

defineProps<{
  items: { title: string; url: string; id: number; show: boolean }[];
}>();
</script>
