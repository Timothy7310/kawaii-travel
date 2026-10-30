<template>
  <div class="w-full flex flex-col gap-2">
    <div
      class="grid grid-cols-[1fr_auto] items-center gap-y-1 gap-x-2 p-4 bg-linear-to-br from-fuchsia-200 dark:from-gray-700 from-40% to-blue-400 dark:to-cyan-800 rounded-md w-full"
    >
      <input
        type="range"
        class="progress-bar"
        v-model.number="progress"
        :max="duration"
        min="0"
        step="0.1"
        aria-label="Позиция аудиозаписи"
        :disabled="!isCurrent || !duration"
        :style="progressStyle"
      />

      <div class="flex items-center gap-1">
        <button
          :aria-label="isMuted ? 'Включить звук' : 'Выключить звук'"
          class="cursor-pointer text-white"
          @click="toggleMute"
        >
          <!-- Полный звук -->
          <svg
            v-if="volume >= 0.7"
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
          >
            <!-- Icon from Material Line Icons by Vjacheslav Trushkin - https://github.com/cyberalien/line-md/blob/master/license.txt -->
            <g fill="currentColor">
              <path d="M14 12c0 0 0 0 0 0c0 0 0 0 0 0Z">
                <animate
                  fill="freeze"
                  attributeName="d"
                  begin="0.4s"
                  dur="0.2s"
                  values="M14 12c0 0 0 0 0 0c0 0 0 0 0 0Z;M14 16c1.5 -0.71 2.5 -2.24 2.5 -4c0 -1.77 -1 -3.26 -2.5 -4Z"
                />
              </path>
              <path
                d="M14 12c0 0 0 0 0 0c0 0 0 0 0 0v0c0 0 0 0 0 0c0 0 0 0 0 0Z"
              >
                <animate
                  fill="freeze"
                  attributeName="d"
                  begin="0.4s"
                  dur="0.4s"
                  values="M14 12c0 0 0 0 0 0c0 0 0 0 0 0v0c0 0 0 0 0 0c0 0 0 0 0 0Z;M14 3.23c4 0.91 7 4.49 7 8.77c0 4.28 -3 7.86 -7 8.77v-2.07c2.89 -0.86 5 -3.53 5 -6.7c0 -3.17 -2.11 -5.85 -5 -6.71Z"
                />
              </path>
            </g>
            <path
              fill="currentColor"
              fill-opacity="0"
              stroke="currentColor"
              stroke-dasharray="32"
              stroke-dashoffset="32"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 10h3.5l3.5 -3.5v10.5l-3.5 -3.5h-3.5Z"
            >
              <animate
                fill="freeze"
                attributeName="fill-opacity"
                begin="0.8s"
                dur="0.5s"
                values="0;1"
              />
              <animate
                fill="freeze"
                attributeName="stroke-dashoffset"
                dur="0.4s"
                values="32;0"
              />
            </path>
          </svg>

          <!-- Средний звук -->
          <svg
            v-else-if="volume >= 0.5"
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
          >
            <!-- Icon from Material Line Icons by Vjacheslav Trushkin - https://github.com/cyberalien/line-md/blob/master/license.txt -->
            <path fill="currentColor" d="M16 12c0 0 0 0 0 0c0 0 0 0 0 0Z">
              <animate
                fill="freeze"
                attributeName="d"
                begin="0.4s"
                dur="0.2s"
                values="M16 12c0 0 0 0 0 0c0 0 0 0 0 0Z;M16 16c1.5 -0.71 2.5 -2.24 2.5 -4c0 -1.77 -1 -3.26 -2.5 -4Z"
              />
            </path>
            <path
              fill="currentColor"
              fill-opacity="0"
              stroke="currentColor"
              stroke-dasharray="32"
              stroke-dashoffset="32"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 10h3.5l3.5 -3.5v10.5l-3.5 -3.5h-3.5Z"
            >
              <animate
                fill="freeze"
                attributeName="fill-opacity"
                begin="0.6s"
                dur="0.5s"
                values="0;1"
              />
              <animate
                fill="freeze"
                attributeName="stroke-dashoffset"
                dur="0.4s"
                values="32;0"
              />
            </path>
          </svg>

          <!-- Тихий звук -->
          <svg
            v-else-if="volume > 0 && !isMuted"
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
          >
            <!-- Icon from Material Line Icons by Vjacheslav Trushkin - https://github.com/cyberalien/line-md/blob/master/license.txt -->
            <path
              fill="currentColor"
              fill-opacity="0"
              stroke="currentColor"
              stroke-dasharray="32"
              stroke-dashoffset="32"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M8 10h3.5l3.5 -3.5v10.5l-3.5 -3.5h-3.5Z"
            >
              <animate
                fill="freeze"
                attributeName="fill-opacity"
                begin="0.4s"
                dur="0.5s"
                values="0;1"
              />
              <animate
                fill="freeze"
                attributeName="stroke-dashoffset"
                dur="0.4s"
                values="32;0"
              />
            </path>
          </svg>

          <!-- Выкл. звук -->
          <svg
            v-else-if="isMuted"
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
          >
            <!-- Icon from Material Line Icons by Vjacheslav Trushkin - https://github.com/cyberalien/line-md/blob/master/license.txt -->
            <g
              fill="none"
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
            >
              <path
                fill="currentColor"
                fill-opacity="0"
                stroke-dasharray="32"
                stroke-dashoffset="32"
                d="M4 10h3.5l3.5 -3.5v10.5l-3.5 -3.5h-3.5Z"
              >
                <animate
                  fill="freeze"
                  attributeName="fill-opacity"
                  begin="0.8s"
                  dur="0.5s"
                  values="0;1"
                />
                <animate
                  fill="freeze"
                  attributeName="stroke-dashoffset"
                  dur="0.4s"
                  values="32;0"
                />
              </path>
              <path stroke-dasharray="8" stroke-dashoffset="8" d="M16 10l4 4">
                <animate
                  fill="freeze"
                  attributeName="stroke-dashoffset"
                  begin="0.4s"
                  dur="0.2s"
                  values="8;0"
                />
              </path>
              <path stroke-dasharray="8" stroke-dashoffset="8" d="M20 10l-4 4">
                <animate
                  fill="freeze"
                  attributeName="stroke-dashoffset"
                  begin="0.6s"
                  dur="0.2s"
                  values="8;0"
                />
              </path>
            </g>
          </svg>
        </button>
        <input
          type="range"
          class="volume-slider"
          v-model.number="volume"
          min="0"
          max="1"
          step="0.1"
          :style="volumeStyle"
        />
      </div>

      <div v-if="duration > 0" class="flex items-center gap-1 text-sm">
        <span>{{ formatTime(currentTime) }}</span>
        <span class="text-gray-400">/</span>
        <span class="text-gray-400">{{ formatTime(duration) }}</span>
      </div>
    </div>

    <p v-if="errorMessage" role="alert" class="text-sm text-gray-700 dark:text-gray-300">
      {{ errorMessage }}
    </p>

    <div class="grid grid-cols-[1fr_auto_1fr] gap-3">
      <UButton
        size="lg"
        color="info"
        variant="subtle"
        class="justify-center cursor-pointer shadow shadow-fuchsia-200 dark:shadow-cyan-100/60 active:shadow-none active:scale-95"
        :disabled="!isCurrent || !duration"
        aria-label="Назад на 10 секунд"
        @click="handleSeekBackward"
      >
        <Icon name="material-symbols:replay-10-rounded" size="24" />
      </UButton>
      <button
        class="cursor-pointer text-blue-400 dark:text-blue-300"
        :aria-label="isPlaying ? 'Пауза' : 'Воспроизведение'"
        @click="togglePlayPause"
      >
        <Icon
          v-if="isPlaying"
          name="kawaii-icon:play-to-pause-transition"
          size="32"
          mode="svg"
        />
        <Icon
          v-else
          name="kawaii-icon:pause-to-play-transition"
          size="32"
          mode="svg"
        />
      </button>
      <UButton
        size="lg"
        color="info"
        variant="subtle"
        class="justify-center cursor-pointer shadow shadow-fuchsia-200 dark:shadow-cyan-100/60 active:shadow-none active:scale-95"
        :disabled="!isCurrent || !duration"
        aria-label="Вперёд на 10 секунд"
        @click="handleSeekForward"
      >
        <Icon name="material-symbols:forward-10-rounded" size="24" />
      </UButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { formatAudioTime, useAudioPlaybackStore } from "../lib/audio-playback";

interface IProps {
  audio: string;
  title?: string;
}

const props = withDefaults(defineProps<IProps>(), { title: "Аудиогид" });
const playback = useAudioPlaybackStore();
const isCurrent = computed(() => playback.activeTrack?.src === props.audio);
const isPlaying = computed(() => isCurrent.value && playback.isPlaying);
const currentTime = computed(() => isCurrent.value ? playback.currentTime : 0);
const duration = computed(() => isCurrent.value ? playback.duration : 0);
const errorMessage = computed(() =>
  isCurrent.value || !playback.activeTrack ? playback.errorMessage : ""
);
const progress = computed({
  get: () => currentTime.value,
  set: (value: number) => { if (isCurrent.value) playback.seek(value); },
});
const volume = computed({
  get: () => playback.volume,
  set: (value: number) => playback.setVolume(value),
});
const isMuted = computed(() => volume.value === 0);
const progressStyle = computed(() => ({
  "--progress": `${duration.value > 0 ? currentTime.value / duration.value * 100 : 0}%`,
  "--progress-color": "var(--color-blue-400)",
  "--remaining-color": "var(--color-white)",
}));
const volumeStyle = computed(() => ({
  "--volume-progress": `${volume.value * 100}%`,
  "--volume-color": "var(--color-blue-400)",
  "--volume-bg": "var(--color-black)",
}));

const togglePlayPause = () => playback.toggle({ src: props.audio, title: props.title });
const handleSeekBackward = () => playback.seek(currentTime.value - 10);
const handleSeekForward = () => playback.seek(currentTime.value + 10);
const toggleMute = () => playback.toggleMute();
const formatTime = formatAudioTime;
</script>

<style>
.progress-bar {
  height: 6px;
  background: linear-gradient(
    to right,
    var(--progress-color) var(--progress),
    var(--remaining-color) var(--progress)
  );
  border-radius: 3px;
  outline: none;
  appearance: none;

  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.progress-bar::-webkit-slider-runnable-track {
  height: 6px;
  background: linear-gradient(
    to right,
    var(--progress-color) var(--progress),
    var(--remaining-color) var(--progress)
  );
  border-radius: 3px;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.1);
}

.progress-bar::-moz-range-track {
  height: 6px;
  background: linear-gradient(
    to right,
    var(--progress-color) var(--progress),
    var(--remaining-color) var(--progress)
  );
  border-radius: 3px;
}

.progress-bar::-webkit-slider-thumb {
  appearance: none;
  width: 16px;
  height: 16px;
  background: var(--color-white);
  border: 2px solid var(--color-blue-400);
  border-radius: 50%;
  cursor: pointer;
  margin-top: -5px;
  position: relative;
  z-index: 1;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2),
    0 0 0 1px rgba(255, 255, 255, 0.5) inset;
  transition: transform 0.2s, box-shadow 0.2s;
}

.progress-bar::-webkit-slider-thumb:active {
  transform: scale(1.2);
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.3),
    0 0 0 2px rgba(255, 255, 255, 0.5) inset;
}

.progress-bar::-moz-range-thumb {
  width: 16px;
  height: 16px;
  background: var(--color-white);
  border: 2px solid var(--color-blue-400);
  border-radius: 50%;
  cursor: pointer;
  position: relative;
  z-index: 1;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2),
    0 0 0 1px rgba(255, 255, 255, 0.5) inset;
  transition: transform 0.2s, box-shadow 0.2s;
}

.progress-bar::-moz-range-thumb:active {
  transform: scale(1.2);
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.3),
    0 0 0 2px rgba(255, 255, 255, 0.5) inset;
}

.volume-slider {
  width: 60px;
  height: 6px;
  background: linear-gradient(
    to right,
    var(--volume-color) var(--volume-progress),
    var(--volume-bg) var(--volume-progress)
  );
  border-radius: 3px;
  appearance: none;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.volume-slider::-webkit-slider-thumb {
  appearance: none;
  width: 12px;
  height: 12px;
  background: var(--color-white);
  border-radius: 50%;
  cursor: pointer;
  border: none;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2),
    0 0 0 1px rgba(255, 255, 255, 0.5) inset;
  transition: transform 0.2s, box-shadow 0.2s;
}

.volume-slider::-webkit-slider-thumb:active {
  transform: scale(1.2);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4),
    0 0 0 3px rgba(255, 255, 255, 0.5) inset;
}

.volume-slider::-moz-range-thumb {
  width: 12px;
  height: 12px;
  background: var(--color-white);
  border-radius: 50%;
  cursor: pointer;
  border: none;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2),
    0 0 0 1px rgba(255, 255, 255, 0.5) inset;
  transition: transform 0.2s, box-shadow 0.2s;
}

.volume-slider::-moz-range-thumb:active {
  transform: scale(1.2);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4),
    0 0 0 3px rgba(255, 255, 255, 0.5) inset;
}
</style>
