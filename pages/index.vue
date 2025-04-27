<template>
  <BaseLogo />
  <BaseContainer inner-classes="flex-col gap-10">
    <h1 class="text-4xl tab:text-5xl font-medium">Выберите страну</h1>

    <BaseList :items="tripsStore?.trips?.countries" />
  </BaseContainer>
</template>

<script setup lang="ts">
const tripsStore = useTripsStore();
</script>
