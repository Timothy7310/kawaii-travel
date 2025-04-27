<template>
  <main class="mx-auto w-full max-w-screen-xl p-5">
    <div class="flex justify-between items-center" :class="innerClasses">
      <slot></slot>
    </div>
  </main>
</template>
<script setup lang="ts">
// name: 'BaseContainer'
type Props = { innerClasses?: string };

defineProps<Props>();
</script>
