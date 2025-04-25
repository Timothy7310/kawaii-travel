<template>
  <button class="flex flex-col gap-2 items-center">
    <SharedNoFace :is-animate="isAnimate" />
    <span class="relative flex size-3">
      <span
        class="absolute inline-flex size-full animate-ping rounded-full bg-gray-500 opacity-75"
      ></span>
      <span
        class="relative inline-flex size-3 rounded-full bg-black border-2 border-white"
      ></span>
    </span>
  </button>
</template>

<script setup lang="ts">
// name: 'SharedNoFaceMarker'
import SharedNoFace from "~/components/Shared/NoFace.vue";
defineProps<{ isAnimate: boolean }>();
</script>
