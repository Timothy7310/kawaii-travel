<template>
  <button class="flex flex-col gap-2 items-center">
    <SharedTotoro :is-animate="isAnimate" class="bg-red-600 rounded-full">
      <span
        v-if="orderNumber"
        class="text-black text-sm font-semibold absolute left-1/2 -translate-x-1/2"
      >
        {{ orderNumber }}</span
      >
    </SharedTotoro>
    <div class="size-3 bg-red-600 rounded-full border-2 border-white"></div>
  </button>
</template>

<script setup lang="ts">
import SharedTotoro from "~/components/Shared/Totoro.vue";

defineProps<{ isAnimate: boolean; orderNumber?: number }>();
</script>
