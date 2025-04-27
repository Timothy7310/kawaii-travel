<template>
  <BaseLogo />
  <BaseContainer inner-classes="flex-col gap-10">
    <h1 class="text-4xl tab:text-5xl font-medium">Выберите город</h1>
    <BaseList :items="currentCities" />
    <NuxtLink class="underline" to="/"> Назад </NuxtLink>
  </BaseContainer>
</template>

<script setup lang="ts">
const route = useRoute();
const tripsStore = useTripsStore();

const country = computed(() => route.params.country);
const currentCities = computed(() => {
  if (!tripsStore.trips?.countries?.length) return [];

  return (
    tripsStore.trips.countries.find((x) => x.name === country.value)?.cities ||
    []
  );
});

console.log(route);
</script>
