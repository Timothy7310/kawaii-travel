<template>
  <button class="flex flex-col gap-2 items-center">
    <Totoro :is-animate="isAnimate" class="bg-red-600 rounded-full">
      <span
        v-if="orderNumber"
        class="text-black text-sm font-semibold absolute left-1/2 -translate-x-1/2"
      >
        {{ orderNumber }}
      </span>
    </Totoro>
    <div class="size-3 bg-red-600 rounded-full border-2 border-white"></div>
  </button>
</template>

<script setup lang="ts">
import Totoro from '@/shared/ui/Totoro/Totoro.vue';

defineProps<{ isAnimate: boolean; orderNumber?: string }>();
</script>
