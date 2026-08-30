<template>
  <div class="grid grid-rows-[auto_1fr] h-full py-4">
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
</script>
