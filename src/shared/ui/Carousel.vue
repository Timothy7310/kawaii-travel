<template>
  <div class="relative">
    <UCarousel
      v-slot="{ item }"
      arrows
      dots
      :items="images"
      :ui="{
        controls: 'absolute -top-8 inset-x-12',
        dots: '-top-7',
        dot: 'w-6 h-1',
      }"
      class="w-full mt-14"
    >
      <figure v-if="item" class="flex flex-col gap-1">
        <NuxtImg
          :src="item.src"
          :alt="item.alt"
          class="w-full h-60 object-cover rounded-xl cursor-zoom-in"
          @click="() => previewImg(item)"
        />
        <figcaption class="text-xs text-gray-700 dark:text-white">
          {{ item.alt ? `${item.alt}.` : "" }}
          <a
            v-if="item.source"
            :href="item.source.link"
            target="_blank"
            class="underline underline-offset-2 decoration-fuchsia-300"
          >
            {{ `Источник: ${item.source.name}` }}
          </a>
        </figcaption>
      </figure>
    </UCarousel>

    <UModal v-model:open="isPreviewOpen">
      <template #body>
        <div class="justify-center flex w-full">
          <NuxtImg
            :src="preview.src"
            :alt="preview.alt"
            class="object-contain w-full max-h-80vh rounded-xl"
          />
        </div>
      </template>
    </UModal>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

/** Универсальная картинка UI-кита: без привязки к бизнес-домену. */
type CarouselImage = {
  src: string;
  alt?: string;
  source?: { link: string; name: string };
};

defineProps<{ images: CarouselImage[] }>();

const isPreviewOpen = ref(false);
const preview = ref<Nullable<CarouselImage>>(null);
const previewImg = (payload: CarouselImage) => {
  preview.value = payload;
  isPreviewOpen.value = true;
};
</script>
