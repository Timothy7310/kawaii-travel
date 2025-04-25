<template>
  <div
    class="py-3 px-6 rounded-md flex flex-col gap-4 border-2 border-pink-400 shadow-pink-300 bg-transparent backdrop-blur shadow-lg"
  >
    <slot></slot>
    <button class="text-black" @click.stop="emit('close')">закрыть</button>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{ (e: "close"): void }>();
</script>

<style>
.test {
  --border-size: 0.3rem;
  border: var(--border-size) solid transparent;

  /* Paint an image in the border */
  border-image: conic-gradient(
      from var(--angle),
      #d53e33 0deg 90deg,
      #fbb300 90deg 180deg,
      #377af5 180deg 270deg,
      #399953 270deg 360deg
    )
    1 stretch;
  background: rgb(255 255 255 / var(--opacity));
}

@property --opacity {
  syntax: "<number>";
  initial-value: 0.5;
  inherits: false;
}

@property --angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}

@keyframes opacityChange {
  to {
    --opacity: 1;
  }
}

@keyframes rotate {
  to {
    --angle: 360deg;
  }
}

.test {
  animation: rotate 4s linear infinite, opacityChange 3s infinite alternate;
}
</style>
