<template>
  <BaseLogo />
  <BaseContainer inner-classes="flex-col gap-10">
    <h1 class="text-5xl font-medium">Выберите город</h1>
    <RouterLink class="underline" to="/"> Назад </RouterLink>

    <BaseList :items="currentCities" />
  </BaseContainer>
</template>

<script setup lang="ts">
const route = useRoute();
const tripsStore = useTripsStore();

const country = computed(() => route.params.country);
const currentCities = computed(() => {
  return (
    tripsStore.trips.countries.find((x) => x.name === country.value)?.cities ||
    []
  );
});

console.log(route);
</script>
