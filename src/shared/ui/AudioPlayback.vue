<template>
  <audio ref="audioElement" preload="metadata" class="hidden" aria-hidden="true" />
  <section
    v-if="playback.activeTrack"
    aria-label="Управление аудиогидом"
    class="fixed inset-x-0 bottom-0 z-40 border-t border-gray-300 bg-gray-100 p-3 shadow-lg dark:border-gray-700 dark:bg-gray-900"
  >
    <div class="mx-auto flex w-full max-w-screen-md items-center gap-3">
      <div class="min-w-0 flex-1">
        <p class="truncate text-sm font-medium text-gray-900 dark:text-gray-100">
          {{ playback.activeTrack.title }}
        </p>
        <p class="text-xs text-gray-600 dark:text-gray-300">
          {{ formatAudioTime(playback.currentTime) }} / {{ formatAudioTime(playback.duration) }}
        </p>
        <p v-if="playback.errorMessage" role="alert" class="text-xs text-gray-700 dark:text-gray-300">
          {{ playback.errorMessage }}
        </p>
      </div>
      <UButton
        color="info"
        variant="soft"
        :aria-label="playback.isPlaying ? 'Пауза аудиогида' : 'Продолжить аудиогид'"
        :label="playback.isPlaying ? 'Пауза' : 'Продолжить'"
        @click="playback.toggle(playback.activeTrack)"
      />
      <UButton
        color="neutral"
        variant="ghost"
        label="Стоп"
        aria-label="Остановить аудиогид"
        @click="playback.stop()"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { formatAudioTime, useAudioPlaybackStore } from "../lib/audio-playback";

const playback = useAudioPlaybackStore();
const audioElement = ref<HTMLAudioElement | null>(null);
let disconnect: (() => void) | undefined;

onMounted(() => {
  if (audioElement.value) disconnect = playback.attachPlayer(audioElement.value);
});
onBeforeUnmount(() => disconnect?.());
</script>
