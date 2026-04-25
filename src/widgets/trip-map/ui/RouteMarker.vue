<template>
  <UDrawer v-model:open="isOpen">
    <TotoroMarker is-animate :order-number="orderNumber" class="cursor-pointer" />

    <template #content>
      <div class="mx-auto w-full max-w-sm py-6 flex flex-col gap-4">
        <h2
          v-if="title || orderNumber"
          class="text-lg font-semibold leading-none tracking-tight text-black dark:text-white"
        >
          {{ orderNumber ? `${orderNumber}.` : "" }} {{ title }}
        </h2>

        <ImageCarousel v-if="images?.length" :images="images" />

        <AudioPlayer v-if="audio" :audio="audio" />

        <div v-if="text" v-html="text" class="max-h-52 overflow-y-scroll v-html-point-text"></div>

        <UButton
          variant="outline"
          color="neutral"
          size="xl"
          class="justify-center cursor-pointer"
          @click="isOpen = false"
        >
          Закрыть
        </UButton>
      </div>
    </template>
  </UDrawer>
</template>

<script setup lang="ts">
import { AudioPlayer } from "@/features/audio-player";
import { ImageCarousel } from "@/features/image-carousel";

defineProps<{
  orderNumber?: string;
  title?: string;
  audio: string;
  text?: string;
  images: any;
}>();

const isOpen = ref(false);
</script>
