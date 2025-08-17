<template>
  <UDrawer v-model:open="isOpen">
    <SharedTotoroMarker
      is-animate
      :order-number="orderNumber"
      class="cursor-pointer"
    />

    <template #content>
      <div class="mx-auto w-full max-w-sm py-6 flex flex-col gap-4">
        <h2
          v-if="title || orderNumber"
          class="text-lg font-semibold leading-none tracking-tight text-black dark:text-white"
        >
          {{ orderNumber ? `${orderNumber}.` : "" }} {{ title }}
        </h2>

        <BaseCarousel v-if="images?.length" :images="images" />

        <BaseAudioPlayer v-if="audio" :audio="audio" />

        <div
          v-if="text"
          v-html="text"
          class="max-h-52 overflow-y-scroll v-html-point-text"
        ></div>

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
// name: 'BaseMarker'
defineProps<{
  orderNumber?: string;
  title?: string;
  audio: string;
  text?: string;
  images: any;
}>();

const isOpen = ref(false);
</script>
