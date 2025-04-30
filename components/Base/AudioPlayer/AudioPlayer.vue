<template>
  <div class="w-full flex flex-col gap-2">
    <audio
      ref="playerRef"
      controls
      class="bg-gradient-to-br from-gray-500 from-40% to-cyan-600 rounded-md w-full"
      @play="isPlaying = true"
      @pause="isPlaying = false"
    >
      <source :src="audio" type="audio/mpeg" />
      Ваш браузер не поддерживает аудио элемент.
    </audio>

    <div class="grid grid-cols-[1fr_auto_1fr] gap-3">
      <UButton
        size="lg"
        color="info"
        variant="subtle"
        class="justify-center cursor-pointer"
        @click="handleSeekBackward"
      >
        Назад на 10 секунд
      </UButton>
      <button
        class="cursor-pointer text-blue-400 dark:text-blue-300"
        :aria-label="isPlaying ? 'Пауза' : 'Воспроизведение'"
        @click="togglePlayPause"
      >
        <svg
          v-if="isPlaying"
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
        >
          <!-- Icon from Material Line Icons by Vjacheslav Trushkin - https://github.com/cyberalien/line-md/blob/master/license.txt -->
          <path
            fill="none"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M13 15L8 18L8 6L13 9L13 9M13 9L18 12L18 12L13 15L13 15"
          >
            <animate
              fill="freeze"
              attributeName="d"
              dur="0.3s"
              keyTimes="0;0.33;1"
              values="M13 15L8 18L8 6L13 9L13 9M13 9L18 12L18 12L13 15L13 15;M13 15L8 18L8 6L13 9L13 15M13 9L18 12L18 12L13 15L13 9;M9 18L7 18L7 6L9 6L9 18M15 6L17 6L17 18L15 18L15 6"
            />
          </path>
        </svg>
        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
        >
          <!-- Icon from Material Line Icons by Vjacheslav Trushkin - https://github.com/cyberalien/line-md/blob/master/license.txt -->
          <path
            fill="none"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9 18L7 18L7 6L9 6L9 18M15 6L17 6L17 18L15 18L15 6"
          >
            <animate
              fill="freeze"
              attributeName="d"
              dur="0.3s"
              keyTimes="0;0.66;1"
              values="M9 18L7 18L7 6L9 6L9 18M15 6L17 6L17 18L15 18L15 6;M13 15L8 18L8 6L13 9L13 15M13 9L18 12L18 12L13 15L13 9;M13 15L8 18L8 6L13 9L13 9M13 9L18 12L18 12L13 15L13 15"
            />
          </path>
        </svg>
      </button>
      <UButton
        size="lg"
        color="info"
        variant="subtle"
        class="justify-center cursor-pointer"
        @click="handleSeekForward"
      >
        Вперёд на 10 секунд
      </UButton>
    </div>
  </div>
</template>

<script setup lang="ts">
// name: 'BaseAudioPlayer'
defineProps<{ audio: string }>();

const playerRef = ref<HTMLAudioElement>();
const isPlaying = ref(false);

const togglePlayPause = () => {
  if (!playerRef.value) return;

  if (isPlaying.value) {
    playerRef.value.pause();
  } else {
    playerRef.value.play();
  }
};

const handleSeekBackward = () => {
  if (!playerRef.value) return;
  playerRef.value.currentTime = Math.max(0, playerRef.value.currentTime - 10);
};

const handleSeekForward = () => {
  if (!playerRef.value) return;

  const duration = playerRef.value.duration || 0;
  playerRef.value.currentTime = Math.min(
    duration,
    playerRef.value.currentTime + 10
  );
};
</script>
