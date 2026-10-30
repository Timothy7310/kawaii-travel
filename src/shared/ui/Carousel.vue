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
          class="w-full h-60 rounded-xl cursor-zoom-in"
          :class="item.fit === 'contain' ? 'object-contain' : 'object-cover'"
          @click="() => previewImg(item)"
        />
        <figcaption class="text-xs text-gray-700 dark:text-white">
          {{ item.alt ? `${item.alt}.` : "" }}
          <a
            v-if="item.source"
            :href="item.source.link"
            target="_blank"
            rel="noopener noreferrer"
            class="underline underline-offset-2 decoration-fuchsia-300"
          >
            {{ `Источник: ${item.source.name}` }}
          </a>
          <span v-if="item.author"> Фото: {{ item.author }}.</span>
          <template v-if="item.license">
            <a
              v-if="item.license.link"
              :href="item.license.link"
              target="_blank"
              rel="noopener noreferrer"
              class="ml-1 underline underline-offset-2"
            >
              {{ item.license.name }}
            </a>
            <span v-else class="ml-1">{{ item.license.name }}</span>
          </template>
        </figcaption>
      </figure>
    </UCarousel>

    <UModal v-model:open="isPreviewOpen">
      <template #body>
        <div class="justify-center flex w-full">
          <NuxtImg
            v-if="preview"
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
  fit?: "cover" | "contain";
  source?: { link: string; name: string };
  author?: string;
  license?: { name: string; link?: string };
};

defineProps<{ images: CarouselImage[] }>();

const isPreviewOpen = ref(false);
const preview = ref<Nullable<CarouselImage>>(null);
const previewImg = (payload: CarouselImage) => {
  preview.value = payload;
  isPreviewOpen.value = true;
};
</script>
