<template>
  <BaseLogo />
  <BaseContainer inner-classes="flex-col gap-4">
    <h1 class="text-2xl font-medium">Выбери маршрут</h1>
    <RouterLink class="underline" :to="`/${$route.params.country}`">
      Назад
    </RouterLink>

    <BaseList :items="currentTrips" />
  </BaseContainer>
</template>

<script setup lang="ts">
const route = useRoute();
const tripsStore = useTripsStore();

const country = computed(() => route.params.country);
const city = computed(() => route.params.city);

const currentTrips = computed(() => {
  return (
    tripsStore.trips.countries
      .find((x) => x.name === country.value)
      ?.cities.find((x) => x.name === city.value)?.trips || []
  );
});
</script>
