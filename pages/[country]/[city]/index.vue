<template>
  <BaseLogo />
  <BaseContainer inner-classes="flex-col gap-10">
    <h1 class="text-4xl tab:text-5xl font-medium">Выбери маршрут</h1>
    <BaseList :items="currentTrips" />
    <NuxtLink class="underline" :to="`/${$route.params.country}`">
      Назад
    </NuxtLink>
  </BaseContainer>
</template>

<script setup lang="ts">
const route = useRoute();
const tripsStore = useTripsStore();

const country = computed(() => route.params.country);
const city = computed(() => route.params.city);

const currentTrips = computed(() => {
  if (!tripsStore.trips?.countries?.length) return [];

  return (
    tripsStore.trips.countries
      .find((x) => x.name === country.value)
      ?.cities.find((x) => x.name === city.value)?.trips || []
  );
});
</script>
