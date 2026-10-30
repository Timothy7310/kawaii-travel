<template>
  <UDrawer v-model:open="isOpen">
    <TotoroMarker
      is-animate
      :order-number="orderNumber"
      class="cursor-pointer"
    />

    <template #content>
      <div
        class="mx-auto w-full max-w-sm py-6 px-4 flex flex-col gap-4 overflow-y-scroll"
      >
        <h2
          v-if="title || orderNumber"
          class="text-lg font-semibold leading-none tracking-tight text-black dark:text-white"
        >
          {{ orderNumber ? `${orderNumber}.` : "" }} {{ title }}
        </h2>

        <Carousel v-if="images?.length" :images="images" />

        <AudioPlayer
          v-if="audio"
          :audio="audio"
          :title="[orderNumber, title].filter(Boolean).join('. ')"
        />

        <div
          v-if="text"
          v-html="text"
          class="max-h-52 overflow-y-scroll v-html-point-text shrink-0"
        ></div>

        <UCollapsible class="flex flex-col gap-2">
          <UButton
            label="Доп. информация"
            color="neutral"
            variant="subtle"
            trailing-icon="i-lucide-chevron-down"
            block
          />

          <template #content>
            <div class="flex flex-col gap-2">
              <template v-if="sources?.length">
                <h3 class="text-xl font-medium mb-1">Источники</h3>
                <ul class="flex flex-col gap-2">
                  <li v-for="source in sources" :key="source.link">
                    <a
                      :href="source.link"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="underline underline-offset-2"
                    >
                      {{ source.name }}
                    </a>
                  </li>
                </ul>
              </template>
              <h3 class="text-xl font-medium mb-1">Замечания по маршруту</h3>
              <p>
                Вы можете помочь проекту, написав на почту свои пожелания по
                маршруту. Ошибки в тексте, более интересные места, свои
                фотографии или подкорректировать кооридинаты точки
              </p>
              <p>
                Заранее, больше спасибо вам
                <span class="text-fuchsia-300 font-bold">^_^</span>
              </p>
              <div class="flex items-center gap-2">
                <a
                  :href="`mailto:timothy@zipker.ru?subject=Маршрут:${routeTitle}. Точка:${orderNumber}. ${title}`"
                  class="underline underline-offset-2 decoration-fuchsia-300 font-medium"
                >
                  Почта
                </a>
                <button
                  class="underline underline-offset-2 decoration-dashed decoration-fuchsia-300 cursor-pointer active:scale-95"
                  @click="copyCurrentCoordinates"
                >
                  {{ isCopy ? "Скопировано" : "Скопировать координаты" }}
                </button>
              </div>
            </div>
          </template>
        </UCollapsible>

        <UButton
          variant="outline"
          color="neutral"
          size="xl"
          class="justify-center cursor-pointer active:scale-95"
          @click="isOpen = false"
        >
          Закрыть
        </UButton>
      </div>
    </template>
  </UDrawer>
</template>

<script setup lang="ts">
import { ref } from "vue";
import type { TripPointImage, TripPointSource } from "@/entities/trip";
import { AudioPlayer, Carousel, TotoroMarker } from "@/shared/ui";

defineProps<{
  routeTitle?: string;
  orderNumber?: string;
  title?: string;
  audio: string;
  text?: string;
  sources?: TripPointSource[];
  images?: TripPointImage[];
}>();

const toast = useToast();
const isOpen = ref(false);

const isCopy = ref(false);
function copyCurrentCoordinates() {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const coords = `Координаты: ${position.coords.latitude}, ${position.coords.longitude}`;
      navigator.clipboard
        .writeText(coords)
        .then(() => {
          isCopy.value = true;
          setTimeout(() => (isCopy.value = false), 1000);
        })
        .catch((err) => {
          toast.add({ title: `Ошибка: ${err.message}`, color: "error" });
        });
    },
    (error) => {
      toast.add({
        title: `Ошибка геолокации: ${error.message}`,
        color: "error",
      });
    },
    { enableHighAccuracy: true, timeout: 5000 }
  );
}
</script>
