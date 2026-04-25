<template>
  <h1 class="text-4xl tab:text-5xl font-medium">Выберите город</h1>
  <List :items="currentCities" />
  <NuxtLink class="underline" to="/"> Назад </NuxtLink>
</template>

<script setup lang="ts">
import { useTripsStore } from "@/entities/trip";

const route = useRoute();
const tripsStore = useTripsStore();

const country = computed(() => route.params.country);
const currentCities = computed(() => {
  if (!tripsStore.trips?.countries?.length) return [];
  return tripsStore.trips.countries.find((x) => x.name === country.value)?.cities || [];
});
</script>
