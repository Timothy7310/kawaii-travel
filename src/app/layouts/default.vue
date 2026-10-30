<template>
  <div class="grid grid-rows-[auto_1fr] h-full py-4" :class="{ 'pb-24': playback.activeTrack }">
    <header>
      <Logo />
    </header>
    <Container inner-classes="flex-col gap-10 h-full">
      <slot />
    </Container>
  </div>
</template>

<script setup lang="ts">
import { Container, Logo } from "@/shared/ui";
import { useAudioPlaybackStore } from "~/src/shared/lib/audio-playback";

const playback = useAudioPlaybackStore();
</script>
