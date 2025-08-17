<template>
  <div class="relative">
    <button
      v-if="images.length > 1"
      @click="swiper.prev()"
      class="absolute z-9 top-1/2 -left-4 -translate-y-1/2 bg-white shadow rounded-full text-cyan-800 size-8 cursor-pointer"
      aria-label="Предыдущий слайд"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        viewBox="0 0 24 24"
      >
        <!-- Icon from Material Line Icons by Vjacheslav Trushkin - https://github.com/cyberalien/line-md/blob/master/license.txt -->
        <path
          fill="none"
          stroke="currentColor"
          stroke-dasharray="10"
          stroke-dashoffset="10"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M9 12l5 -5M9 12l5 5"
        >
          <animate
            fill="freeze"
            attributeName="stroke-dashoffset"
            dur="0.6s"
            values="10;0"
          />
        </path>
      </svg>
    </button>
    <swiper-container ref="containerRef">
      <swiper-slide v-for="(slide, idx) in images" :key="idx">
        <figure class="flex flex-col gap-1">
          <NuxtImg
            :src="slide.src"
            :alt="slide.alt"
            class="w-full h-60 object-cover rounded-xl"
          />
          <figcaption class="text-xs text-gray-700 dark:text-white">
            {{ slide.alt ? `${slide.alt}.` : "" }}
            <a
              v-if="slide.source"
              :href="slide.source.link"
              target="_blank"
              class="underline underline-offset-2 decoration-fuchsia-300"
            >
              {{ `Источник: ${slide.source.name}` }}
            </a>
          </figcaption>
        </figure>
      </swiper-slide>
    </swiper-container>
    <button
      v-if="images.length > 1"
      @click="swiper.next()"
      class="absolute z-9 top-1/2 -right-4 -translate-y-1/2 bg-white shadow rounded-full text-cyan-800 size-8 cursor-pointer"
      aria-label="Следующий слайд"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        viewBox="0 0 24 24"
      >
        <!-- Icon from Material Line Icons by Vjacheslav Trushkin - https://github.com/cyberalien/line-md/blob/master/license.txt -->
        <path
          fill="none"
          stroke="currentColor"
          stroke-dasharray="10"
          stroke-dashoffset="10"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M15 12l-5 -5M15 12l-5 5"
        >
          <animate
            fill="freeze"
            attributeName="stroke-dashoffset"
            dur="0.6s"
            values="10;0"
          />
        </path>
      </svg>
    </button>
  </div>
</template>

<script setup lang="ts">
defineOptions({ name: "BaseCarousel" });
defineProps<{ images: any }>();

const containerRef = ref(null);
const swiper = useSwiper(containerRef);
</script>
